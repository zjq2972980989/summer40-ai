# Summer40 AI — 后端架构设计

> 文件版本: v1.0 | 最后更新: 2025-07-16 | 状态: 初稿

---

## 1. 技术栈总览

| 层级 | 技术选型 | 说明 |
|------|----------|------|
| 框架 | Next.js 14 (App Router) | 全栈 React 框架 |
| 运行时 | Node.js 18+ | Vercel 默认运行时 |
| 后端接口 | API Routes + Server Actions | 混合架构 |
| 数据库 | Supabase (PostgreSQL) | 托管 Postgres + 实时能力 |
| 认证 | Supabase Auth | 邮箱/Apple/Google OAuth |
| ORM | Supabase JS Client / raw SQL | 灵活查询 |
| 部署 | Vercel + Supabase | 零运维托管 |
| SDK 语言 | TypeScript 5.x | 严格模式 |

---

## 2. 目录结构

```
src/
├── app/
│   ├── api/                    # API Routes
│   │   ├── auth/               # 认证相关
│   │   ├── schedule/           # 排课
│   │   ├── ai/                 # AI 流式接口
│   │   ├── fitness/            # 健身
│   │   ├── diet/               # 饮食
│   │   └── feedback/           # 反馈
│   ├── actions/                # Server Actions
│   │   ├── schedule.actions.ts
│   │   ├── task.actions.ts
│   │   ├── study-record.actions.ts
│   │   ├── fitness.actions.ts
│   │   └── diet.actions.ts
│   └── layout.tsx
├── lib/
│   ├── supabase/
│   │   ├── client.ts           # 浏览器端客户端
│   │   └── server.ts           # 服务端客户端
│   ├── middleware/
│   │   ├── auth.ts
│   │   ├── rate-limit.ts
│   │   └── logger.ts
│   ├── errors/
│   │   ├── app-error.ts        # 自定义错误类
│   │   └── handler.ts          # 错误处理工具
│   ├── sync/
│   │   ├── online-sync.ts      # 在线同步
│   │   └── offline-queue.ts    # 离线队列
│   ├── validators/             # Zod 校验
│   ├── constants.ts
│   └── config.ts               # 环境配置
├── types/
│   ├── database.types.ts       # Supabase 类型
│   └── api.types.ts            # API 请求/响应类型
└── middleware.ts               # Next.js 中间件
```

---

## 3. Next.js API Routes 结构

### 3.1 路由设计原则

- **RESTful 风格**：资源导向，动词通过 HTTP Method 表达
- **版本控制**：路径不携带版本号，通过部署管理
- **统一响应格式**：所有接口遵循 `{ data, error, meta }` 结构
- **认证保护**：敏感接口通过 middleware 统一保护

### 3.2 路由总览

| 路径 | 方法 | 说明 | 认证 |
|------|------|------|------|
| `/api/auth/callback` | GET | OAuth 回调处理 | 否 |
| `/api/auth/refresh` | POST | Token 刷新 | 否 |
| `/api/schedule/today` | GET | 获取今日计划 | 是 |
| `/api/schedule/week` | GET | 获取本周计划 | 是 |
| `/api/schedule/generate` | POST | AI 生成计划 | 是 |
| `/api/schedule/adjust` | POST | AI 调整计划 | 是 |
| `/api/ai/stream` | POST | AI 流式响应 | 是 |
| `/api/tasks` | GET/POST | 任务 CRUD | 是 |
| `/api/tasks/[id]` | GET/PUT/DELETE | 单任务操作 | 是 |
| `/api/study-records` | GET/POST | 学习记录 | 是 |
| `/api/fitness/exercises` | GET | 获取动作库 | 是 |
| `/api/diet/analyze` | POST | AI 饮食分析 | 是 |
| `/api/feedback` | POST | 用户反馈 | 是 |

### 3.3 路由实现示例

```typescript
// src/app/api/schedule/today/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { createServerClient } from '@/lib/supabase/server';
import { ApiResponse } from '@/lib/api-response';
import { AppError } from '@/lib/errors/app-error';

export async function GET(request: NextRequest) {
  try {
    const supabase = await createServerClient();
    const { data: { user }, error: authError } = await supabase.auth.getUser();

    if (authError || !user) {
      return ApiResponse.error('UNAUTHORIZED', '未登录', 401);
    }

    const { data, error } = await supabase
      .from('schedules')
      .select('*, tasks(*)')
      .eq('user_id', user.id)
      .eq('date', new Date().toISOString().split('T')[0])
      .single();

    if (error) throw new AppError('DB_ERROR', error.message);

    return ApiResponse.success(data);
  } catch (error) {
    return ApiResponse.fromError(error);
  }
}
```

### 3.4 统一响应格式

```typescript
// src/lib/api-response.ts
export class ApiResponse {
  static success<T>(data: T, meta?: Record<string, unknown>) {
    return NextResponse.json({ data, error: null, meta });
  }

  static error(code: string, message: string, status: number = 400) {
    return NextResponse.json(
      { data: null, error: { code, message }, meta: null },
      { status }
    );
  }

  static fromError(error: unknown) {
    if (error instanceof AppError) {
      return this.error(error.code, error.message, error.status);
    }
    console.error('未预期的错误:', error);
    return this.error('INTERNAL_ERROR', '服务器内部错误', 500);
  }
}
```

---

## 4. Server Actions 设计

### 4.1 设计原则

- **数据变更优先使用 Server Actions**：利用 Next.js 渐进增强
- **客户端表单通过 `useActionState` 绑定**：自动处理 pending/error
- **校验在服务端执行**：使用 Zod 做二次验证
- **权限在 Action 内检查**：不信任客户端

### 4.2 核心 Actions

#### 4.2.1 排课 Actions

```typescript
// src/app/actions/schedule.actions.ts
'use server';

import { z } from 'zod';
import { createServerClient } from '@/lib/supabase/server';
import { AppError } from '@/lib/errors/app-error';

const GenerateScheduleSchema = z.object({
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  preferences: z.object({
    preferredTime: z.enum(['morning', 'afternoon', 'evening']).optional(),
    focusAreas: z.array(z.string()).optional(),
  }).optional(),
});

export async function generateSchedule(
  input: z.infer<typeof GenerateScheduleSchema>
) {
  const supabase = await createServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new AppError('UNAUTHORIZED', '请先登录', 401);

  // 校验
  const parsed = GenerateScheduleSchema.safeParse(input);
  if (!parsed.success) {
    throw new AppError('VALIDATION_ERROR', parsed.error.message);
  }

  // 获取用户数据和近期完成情况
  const { data: recentTasks } = await supabase
    .from('tasks')
    .select('*')
    .eq('user_id', user.id)
    .gte('date', getDateNDaysAgo(3))
    .order('date', { ascending: false });

  // 调用 AI 生成
  const schedule = await aiGenerateSchedule(user.id, recentTasks, parsed.data);

  // 保存到数据库
  const { data, error } = await supabase
    .from('schedules')
    .insert(schedule)
    .select()
    .single();

  if (error) throw new AppError('DB_ERROR', error.message);
  return data;
}

export async function adjustSchedule(userInput: string) {
  // AI 根据用户自然语言调整计划
  const supabase = await createServerClient();
  // ... 实现
}
```

#### 4.2.2 任务 Actions

```typescript
// src/app/actions/task.actions.ts
'use server';

export async function createTask(formData: FormData) {
  // ...
}

export async function updateTaskStatus(taskId: string, status: TaskStatus) {
  // ...
}

export async function reorderTasks(taskIds: string[]) {
  // ...
}
```

### 4.3 错误处理模式

所有 Server Action 统一使用 `try/catch` + `AppError`，前端通过 `useActionState` 的 `error` 字段获取错误信息。

```typescript
export async function safeAction<T>(
  action: () => Promise<T>
): Promise<{ data?: T; error?: { code: string; message: string } }> {
  try {
    const data = await action();
    return { data };
  } catch (e) {
    if (e instanceof AppError) {
      return { error: { code: e.code, message: e.message } };
    }
    return { error: { code: 'UNKNOWN', message: '发生未知错误' } };
  }
}
```

---

## 5. Supabase 集成

### 5.1 浏览器端客户端

```typescript
// src/lib/supabase/client.ts
import { createBrowserClient } from '@supabase/ssr';
import type { Database } from '@/types/database.types';

export function createClient() {
  return createBrowserClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}
```

### 5.2 服务端客户端（API Routes）

```typescript
// src/lib/supabase/server.ts
import { createServerClient as _createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';
import type { Database } from '@/types/database.types';

export async function createServerClient() {
  const cookieStore = await cookies();

  return _createServerClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value, options }) =>
            cookieStore.set(name, value, options)
          );
        },
      },
    }
  );
}
```

### 5.3 数据库表结构

```sql
-- 用户扩展信息
CREATE TABLE user_profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  nickname VARCHAR(50),
  avatar_url TEXT,
  grade VARCHAR(20),          -- 年级
  major VARCHAR(100),         -- 专业
  preferred_time TIME,        -- 偏好学习时间
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 课程/任务模板
CREATE TABLE task_templates (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) NOT NULL,
  title VARCHAR(200) NOT NULL,
  category VARCHAR(50) NOT NULL,   -- study / fitness / diet / leisure
  estimated_duration INT,          -- 分钟
  color VARCHAR(7),                -- 前端展示颜色
  is_default BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 日程表
CREATE TABLE schedules (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) NOT NULL,
  date DATE NOT NULL,
  note TEXT,
  ai_generated BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, date)
);

-- 任务表（每天的具体任务）
CREATE TABLE tasks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) NOT NULL,
  schedule_id UUID REFERENCES schedules(id) ON DELETE CASCADE,
  template_id UUID REFERENCES task_templates(id),
  title VARCHAR(200) NOT NULL,
  category VARCHAR(50) NOT NULL,
  start_time TIME,
  end_time TIME,
  duration INT,                  -- 分钟
  status VARCHAR(20) DEFAULT 'pending',
    -- pending / in_progress / completed / skipped / cancelled
  priority INT DEFAULT 2,        -- 1(高) / 2(中) / 3(低)
  sort_order INT DEFAULT 0,
  completion_rate INT,           -- 0-100
  actual_duration INT,           -- 实际用时(分钟)
  note TEXT,
  date DATE NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 学习记录
CREATE TABLE study_records (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) NOT NULL,
  task_id UUID REFERENCES tasks(id),
  subject VARCHAR(100),
  duration INT NOT NULL,           -- 分钟
  content TEXT,
  reflection TEXT,                 -- 反思/收获
  date DATE NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- AI 对话记录
CREATE TABLE ai_conversations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) NOT NULL,
  scenario VARCHAR(50) NOT NULL,   -- schedule / adjust / summary / fitness / diet
  request_text TEXT NOT NULL,
  response_text TEXT NOT NULL,
  model VARCHAR(50),
  tokens_used INT,
  duration_ms INT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 健身记录
CREATE TABLE fitness_records (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) NOT NULL,
  exercise_name VARCHAR(100),
  sets INT,
  reps INT,
  weight DECIMAL(5,2),          -- kg
  duration INT,                 -- 分钟
  calories INT,
  note TEXT,
  date DATE NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 饮食记录
CREATE TABLE diet_records (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) NOT NULL,
  meal_type VARCHAR(20),         -- breakfast / lunch / dinner / snack
  food_name TEXT[],
  estimated_calories INT,
  protein DECIMAL(5,1),
  carbs DECIMAL(5,1),
  fat DECIMAL(5,1),
  image_url TEXT,
  ai_analyzed BOOLEAN DEFAULT false,
  date DATE NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

### 5.4 索引策略

```sql
-- 用户查询优化
CREATE INDEX idx_tasks_user_date ON tasks(user_id, date);
CREATE INDEX idx_schedules_user_date ON schedules(user_id, date);
CREATE INDEX idx_study_records_user_date ON study_records(user_id, date);
CREATE INDEX idx_fitness_user_date ON fitness_records(user_id, date);
CREATE INDEX idx_diet_user_date ON diet_records(user_id, date);

-- AI 对话查询
CREATE INDEX idx_ai_conversations_user_scenario
  ON ai_conversations(user_id, scenario, created_at DESC);
```

---

## 6. 认证流程

### 6.1 支持的登录方式

| 方式 | 实现 | 优先级 |
|------|------|--------|
| 邮箱密码 | Supabase Auth built-in | P0 |
| Apple ID | Supabase OAuth | P1 |
| Google 登录 | Supabase OAuth | P1 |

### 6.2 登录流程

```
用户点击登录 → 邮箱+密码 / OAuth 弹窗
       ↓
Supabase Auth 处理认证
       ↓
成功 → Supabase Session Cookie 自动设置
       ↓
中间件读取 Cookie → 设置请求上下文
       ↓
重定向到首页 / 回调页面
```

#### 邮箱密码注册/登录

```typescript
// 登录
const { data, error } = await supabase.auth.signInWithPassword({
  email: 'example@email.com',
  password: 'strong-password',
});

// 注册
const { data, error } = await supabase.auth.signUp({
  email: 'example@email.com',
  password: 'strong-password',
  options: {
    data: { nickname: '佳琪' },
  },
});

// 登出
await supabase.auth.signOut();
```

#### OAuth 登录

```typescript
// 触发 OAuth
await supabase.auth.signInWithOAuth({
  provider: 'apple',
  options: {
    redirectTo: `${location.origin}/api/auth/callback`,
  },
});

// Google 同理
await supabase.auth.signInWithOAuth({
  provider: 'google',
  options: {
    redirectTo: `${location.origin}/api/auth/callback`,
  },
});
```

### 6.3 回调处理

```typescript
// src/app/api/auth/callback/route.ts
export async function GET(request: NextRequest) {
  const requestUrl = new URL(request.url);
  const code = requestUrl.searchParams.get('code');

  if (code) {
    const supabase = await createServerClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (error) {
      return NextResponse.redirect(new URL('/auth/error', requestUrl.origin));
    }
  }

  return NextResponse.redirect(new URL('/dashboard', requestUrl.origin));
}
```

### 6.4 Session 管理

- Supabase SSR 包自动管理 Cookie 中的 Session
- Token 刷新由 `@supabase/ssr` 自动处理
- Session 过期时间：默认 1 小时，Refresh Token 有效期 30 天

---

## 7. RLS 安全策略

### 7.1 原则

- **默认拒绝**：所有表默认关闭 public 访问
- **用户隔离**：用户只能操作自己的数据
- **服务端辅助**：API Routes / Server Actions 使用 service_role key 或 user context

### 7.2 策略定义

```sql
-- user_profiles
CREATE POLICY "用户只能查看自己的扩展信息"
  ON user_profiles FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "用户可以更新自己的信息"
  ON user_profiles FOR UPDATE
  USING (auth.uid() = id);

-- tasks
CREATE POLICY "用户只能查看自己的任务"
  ON tasks FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "用户只能插入自己的任务"
  ON tasks FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "用户只能更新自己的任务"
  ON tasks FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "用户只能删除自己的任务"
  ON tasks FOR DELETE
  USING (auth.uid() = user_id);

-- schedules, study_records, fitness_records, diet_records 同理
-- 所有表都基于 user_id 做行级安全

-- ai_conversations（只读保护）
CREATE POLICY "用户只能查看自己的 AI 对话"
  ON ai_conversations FOR SELECT
  USING (auth.uid() = user_id);

-- 允许服务端通过 service_role 写入
-- service_role 不受 RLS 限制，仅在 Server Action / API Route 中使用
```

### 7.3 客户端 vs 服务端访问

| 访问方式 | 使用的 Key | RLS 生效 | 适用场景 |
|----------|-----------|---------|---------|
| 浏览器客户端 | anon key | 是 | 直接数据读取 |
| Server Actions | service_role key | 否（手动检查） | 数据写入/操作 |
| API Routes | service_role key | 否（手动检查） | 复杂查询 |

---

## 8. 中间件

### 8.1 Next.js Middleware

```typescript
// src/middleware.ts
import { createServerClient } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';

// 需要保护的路径
const PROTECTED_ROUTES = [
  '/dashboard',
  '/api/schedule',
  '/api/tasks',
  '/api/ai',
  '/api/study-records',
  '/actions',
];

// 公开路径
const PUBLIC_ROUTES = ['/login', '/register', '/api/auth/callback'];

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const response = NextResponse.next();

  // 跳过公共路径
  if (PUBLIC_ROUTES.some(p => pathname.startsWith(p))) {
    return response;
  }

  // 检查认证
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    { cookies: { getAll: () => request.cookies.getAll() } }
  );

  const { data: { user } } = await supabase.auth.getUser();

  // 保护路径未登录则重定向
  if (PROTECTED_ROUTES.some(p => pathname.startsWith(p)) && !user) {
    const loginUrl = new URL('/login', request.url);
    loginUrl.searchParams.set('redirect', pathname);
    return NextResponse.redirect(loginUrl);
  }

  // 已登录用户访问登录页则跳转仪表盘
  if (pathname.startsWith('/login') && user) {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  return response;
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
};
```

### 8.2 日志中间件

```typescript
// src/lib/middleware/logger.ts
export async function logRequest(
  request: NextRequest,
  durationMs: number,
  statusCode: number
) {
  const log = {
    timestamp: new Date().toISOString(),
    method: request.method,
    path: request.nextUrl.pathname,
    query: Object.fromEntries(request.nextUrl.searchParams),
    userId: request.headers.get('x-user-id') || 'anonymous',
    status: statusCode,
    durationMs,
    userAgent: request.headers.get('user-agent'),
  };

  // 生产环境发送到日志服务
  if (process.env.NODE_ENV === 'production') {
    await fetch(process.env.LOG_ENDPOINT!, {
      method: 'POST',
      body: JSON.stringify(log),
    });
  } else {
    console.log(`[API] ${log.method} ${log.path} ${log.status} ${log.durationMs}ms`);
  }
}
```

### 8.3 限流中间件

```typescript
// src/lib/middleware/rate-limit.ts
import { Ratelimit } from '@upstash/ratelimit';
import { Redis } from '@upstash/redis';

// 生产环境使用 Upstash Redis，开发环境使用内存 Map
const ratelimit = process.env.UPSTASH_REDIS_REST_URL
  ? new Ratelimit({
      redis: Redis.fromEnv(),
      limiter: Ratelimit.slidingWindow(10, '1 m'),  // 每分钟10次
      analytics: true,
    })
  : null;

export async function checkRateLimit(identifier: string) {
  if (!ratelimit) return { success: true };  // 开发环境跳过

  const { success, limit, remaining, reset } = await ratelimit.limit(identifier);
  return { success, limit, remaining, reset };
}
```

---

## 9. 错误处理体系

### 9.1 自定义错误类

```typescript
// src/lib/errors/app-error.ts
export class AppError extends Error {
  constructor(
    public code: string,
    message: string,
    public status: number = 400,
    public details?: Record<string, unknown>
  ) {
    super(message);
    this.name = 'AppError';
  }

  static notFound(message = '资源不存在') {
    return new AppError('NOT_FOUND', message, 404);
  }

  static unauthorized(message = '请先登录') {
    return new AppError('UNAUTHORIZED', message, 401);
  }

  static forbidden(message = '权限不足') {
    return new AppError('FORBIDDEN', message, 403);
  }

  static validation(message: string, details?: Record<string, unknown>) {
    return new AppError('VALIDATION_ERROR', message, 400, details);
  }

  static internal(message = '服务器内部错误') {
    return new AppError('INTERNAL_ERROR', message, 500);
  }
}
```

### 9.2 错误码一览

| 错误码 | HTTP 状态 | 说明 |
|--------|-----------|------|
| `NOT_FOUND` | 404 | 资源不存在 |
| `UNAUTHORIZED` | 401 | 未登录或 Token 过期 |
| `FORBIDDEN` | 403 | 权限不足 |
| `VALIDATION_ERROR` | 400 | 参数校验失败 |
| `AI_SERVICE_DOWN` | 503 | AI 服务不可用 |
| `RATE_LIMITED` | 429 | 请求过于频繁 |
| `DB_ERROR` | 500 | 数据库错误 |
| `INTERNAL_ERROR` | 500 | 未预期错误 |
| `OFFLINE_CONFLICT` | 409 | 离线数据冲突 |

### 9.3 全局错误边界

```typescript
// src/app/error.tsx — 客户端错误边界
'use client';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
      <h2 className="text-xl font-semibold">出错了</h2>
      <p className="text-gray-500">{error.message || '发生未知错误'}</p>
      <button
        onClick={reset}
        className="px-4 py-2 bg-blue-500 text-white rounded-lg"
      >
        重试
      </button>
    </div>
  );
}
```

### 9.4 全局 404 页面

```typescript
// src/app/not-found.tsx
export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
      <h2 className="text-xl font-semibold">页面未找到</h2>
      <p className="text-gray-500">你访问的页面不存在</p>
    </div>
  );
}
```

---

## 10. 数据同步策略

### 10.1 在线模式

- **实时模式**：直接通过 Server Actions / API Routes 操作 Supabase
- **乐观更新**：前端先更新 UI，后台异步同步（失败时回滚）
- **Supabase Realtime**：使用 Supabase Realtime 监听关键数据变更

```typescript
// 乐观更新示例
export async function toggleTask(taskId: string, newStatus: TaskStatus) {
  const queryClient = useQueryClient();

  // 1. 乐观更新缓存
  queryClient.setQueryData(['tasks'], (old: Task[]) =>
    old.map(t => t.id === taskId ? { ...t, status: newStatus } : t)
  );

  try {
    // 2. 后端同步
    await updateTaskStatus(taskId, newStatus);
  } catch {
    // 3. 失败回滚
    queryClient.invalidateQueries({ queryKey: ['tasks'] });
  }
}
```

### 10.2 离线模式

PWA 场景下的离线支持策略：

```typescript
// src/lib/sync/offline-queue.ts
interface OfflineAction {
  id: string;
  type: 'create' | 'update' | 'delete';
  table: string;
  data: Record<string, unknown>;
  timestamp: number;
}

class OfflineQueue {
  private queue: OfflineAction[] = [];
  private storageKey = 'offline_queue';

  constructor() {
    this.loadFromStorage();
    window.addEventListener('online', () => this.sync());
  }

  enqueue(action: Omit<OfflineAction, 'id' | 'timestamp'>) {
    this.queue.push({
      ...action,
      id: crypto.randomUUID(),
      timestamp: Date.now(),
    });
    this.saveToStorage();
  }

  async sync() {
    if (!navigator.onLine || this.queue.length === 0) return;

    const actions = [...this.queue];
    this.queue = [];
    this.saveToStorage();

    for (const action of actions) {
      try {
        await this.executeAction(action);
      } catch (error) {
        console.error('同步失败:', action, error);
        // 重试策略
        if (this.shouldRetry(action)) {
          this.queue.push(action);
        }
      }
    }
    this.saveToStorage();
  }

  private async executeAction(action: OfflineAction) {
    switch (action.type) {
      case 'create':
        // 调用对应 Server Action
        break;
      case 'update':
        // 调用对应 Server Action
        break;
      case 'delete':
        // 调用对应 Server Action
        break;
    }
  }

  private shouldRetry(action: OfflineAction): boolean {
    const maxRetries = 3;
    // 检查重试次数...
    return true;
  }

  private saveToStorage() {
    if (typeof window !== 'undefined') {
      localStorage.setItem(this.storageKey, JSON.stringify(this.queue));
    }
  }

  private loadFromStorage() {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem(this.storageKey);
      if (stored) this.queue = JSON.parse(stored);
    }
  }
}

export const offlineQueue = new OfflineQueue();
```

### 10.3 冲突解决策略

| 场景 | 策略 |
|------|------|
| 创建操作 | 服务端生成 ID，覆盖客户端临时 ID |
| 更新操作 | 最后写入者获胜（Last Write Wins） |
| 删除操作 | 幂等删除（重复删除不报错） |
| 计数器字段 | 服务端原子递增 |

---

## 11. 环境变量与配置

### 11.1 环境变量清单

```bash
# .env.local — 本地开发
# .env.production — 生产环境

# === Supabase ===
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOi...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOi...  # 仅服务端使用

# === OpenAI ===
OPENAI_API_KEY=sk-proj-...
OPENAI_ORGANIZATION=org-...  # 可选
OPENAI_BASE_URL=https://api.openai.com/v1  # 可选，可改为代理地址

# === 限流 ===
UPSTASH_REDIS_REST_URL=https://xxxx.upstash.io
UPSTASH_REDIS_REST_TOKEN=xxxxxxxx

# === 日志 ===
LOG_ENDPOINT=https://log-service.example.com/api/logs
LOG_LEVEL=info  # debug / info / warn / error

# === PWA ===
NEXT_PUBLIC_APP_URL=https://summer40.vercel.app

# === 功能开关 ===
NEXT_PUBLIC_ENABLE_OFFLINE_MODE=false
NEXT_PUBLIC_AI_FALLBACK_ENABLED=true
```

### 11.2 配置管理

```typescript
// src/lib/config.ts
export const config = {
  supabase: {
    url: process.env.NEXT_PUBLIC_SUPABASE_URL!,
    anonKey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    serviceRoleKey: process.env.SUPABASE_SERVICE_ROLE_KEY!,
  },
  openai: {
    apiKey: process.env.OPENAI_API_KEY!,
    organization: process.env.OPENAI_ORGANIZATION,
    baseUrl: process.env.OPENAI_BASE_URL || 'https://api.openai.com/v1',
  },
  app: {
    url: process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
    nodeEnv: process.env.NODE_ENV || 'development',
    logLevel: process.env.LOG_LEVEL || 'info',
  },
  features: {
    offlineMode: process.env.NEXT_PUBLIC_ENABLE_OFFLINE_MODE === 'true',
    aiFallback: process.env.NEXT_PUBLIC_AI_FALLBACK_ENABLED !== 'false',
  },
} as const;
```

---

## 12. 部署架构

### 12.1 架构图

```
┌─────────────────────────────────────────────────────┐
│                    用户设备                           │
│  PWA (Service Worker + IndexedDB for offline cache) │
└──────────────────────┬──────────────────────────────┘
                       │ HTTPS / SSE
                       ▼
┌─────────────────────────────────────────────────────┐
│              Vercel Edge Network                      │
│  ┌──────────┐  ┌──────────┐  ┌──────────────────┐   │
│  │ Next.js  │  │ API      │  │ Server Actions    │   │
│  │ Pages    │  │ Routes   │  │ (Serverless)      │   │
│  └──────────┘  └──────────┘  └──────────────────┘   │
└──────────────────────┬──────────────────────────────┘
                       │
          ┌────────────┼────────────┐
          ▼            ▼            ▼
┌─────────────────┐ ┌──────────┐ ┌─────────────────┐
│   Supabase       │ │ OpenAI   │ │ Upstash Redis    │
│   Postgres +     │ │ GPT-4o   │ │ (限流/缓存)      │
│   Auth + Storage │ │ API      │ │                  │
└─────────────────┘ └──────────┘ └─────────────────┘
```

### 12.2 Vercel 部署配置

```jsonc
// vercel.json
{
  "framework": "nextjs",
  "buildCommand": "next build",
  "outputDirectory": ".next",
  "regions": ["hkg1"],  // 香港节点，亚太延迟最优
  "env": {
    "NEXT_PUBLIC_SUPABASE_URL": "@supabase_url",
    "NEXT_PUBLIC_SUPABASE_ANON_KEY": "@supabase_anon_key",
    "SUPABASE_SERVICE_ROLE_KEY": "@supabase_service_role"
  },
  "functions": {
    "src/app/api/ai/**/*.ts": {
      "maxDuration": 30  // AI 流式接口超时 30s
    }
  }
}
```

### 12.3 Supabase 项目配置

| 配置项 | 值 | 说明 |
|--------|-----|------|
| 区域 | Tokyo (ap-northeast-1) | 亚太延迟最优 |
| 项目级别 | Pro | 生产环境必选 |
| 备份 | 每日自动备份 | 开启 PITR |
| 连接池 | PgBouncer | 用于 Serverless 函数 |

### 12.4 性能优化

1. **API Routes 响应缓存**：对不常变的数据（如动作库）启用 `stale-while-revalidate`
2. **数据库连接池**：Serverless 环境使用 PgBouncer 事务模式连接池
3. **Edge Functions**：认证校验和静态资源部署在 Vercel Edge
4. **图片优化**：使用 Supabase Storage + Next.js Image 组件
5. **增量静态生成 (ISR)**：公开页面使用 ISR 减少数据库查询

---

## 13. 安全最佳实践

1. **API Key 保护**：所有服务端 Key 仅通过 Server Actions / API Routes 访问，不暴露给客户端
2. **输入校验**：所有用户输入经过 Zod 双重校验（客户端 + 服务端）
3. **SQL 注入防护**：始终使用 Supabase Client 的参数化查询，禁止 raw SQL 拼接
4. **HTTPS 强制**：Vercel 自动处理，Supabase 连接默认加密
5. **CORS 策略**：API Routes 限制可信域名
6. **审计日志**：关键操作记录到 `ai_conversations` 表
7. **Rate Limiting**：API 接口实施频率限制
8. **数据最小化**：仅收集应用必需的数据

---

## 14. 开发指南

### 14.1 本地开发启动

```bash
# 1. 安装依赖
pnpm install

# 2. 复制环境变量
cp .env.example .env.local

# 3. 启动 Supabase 本地实例（可选）
npx supabase start

# 4. 启动开发服务器
pnpm dev
```

### 14.2 数据库迁移

```bash
# 创建迁移
npx supabase migration new add_task_table

# 应用迁移
npx supabase db push

# 生成类型
npx supabase gen types typescript --local > src/types/database.types.ts
```

### 14.3 代码规范

- 所有 API Route 和 Server Action 必须有 TypeScript 类型定义
- 数据库查询优先使用 Supabase Client 类型安全查询
- 所有错误必须使用 `AppError` 类封装
- Server Action 返回值必须是可序列化的纯对象
- 敏感操作记录审计日志

---

*本文档是 Summer40 AI 项目的后端架构设计参考，随项目推进持续更新。*
