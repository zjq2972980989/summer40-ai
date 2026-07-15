# Summer40 AI — 开发规范

> 版本：v1.0 | 最后更新：2026-07-16  
> 技术栈：Next.js 14 + TypeScript + Tailwind CSS + shadcn/ui + Supabase + OpenAI API + PWA

---

## 目录

1. [命名规范](#1-命名规范)
2. [TypeScript 规范](#2-typescript-规范)
3. [React 规范](#3-react-规范)
4. [CSS 规范](#4-css-规范)
5. [文件组织规范](#5-文件组织规范)
6. [注释规范](#6-注释规范)
7. [错误处理规范](#7-错误处理规范)
8. [性能规范](#8-性能规范)
9. [代码风格自动化](#9-代码风格自动化)
10. [附录：快速检查清单](#10-附录快速检查清单)

---

## 1. 命名规范

### 1.1 通用原则

- 命名必须**自描述**，让其他开发者一目了然其用途。
- 禁止使用拼音、缩写（除非是业界通用缩写如 API / URL / ID）。
- 命名长度适中：变量 2–4 个单词，函数 3–6 个单词，不贪短，不堆砌。

### 1.2 各类型命名规则

| 类型 | 规范 | 示例 |
|------|------|------|
| 组件名 | `PascalCase` | `FocusTimer`, `StudyPlanCard` |
| 普通函数 | `camelCase` | `formatDuration`, `calculateProgress` |
| 组件 Props 类型 | `PascalCase + Props` | `FocusTimerProps`, `ButtonProps` |
| 状态变量 | `camelCase` | `isLoading`, `focusDuration` |
| Set 状态函数 | `set + PascalCase` | `setIsLoading`, `setFocusDuration` |
| 常量 | `UPPER_SNAKE_CASE` | `MAX_FOCUS_MINUTES`, `API_BASE_URL` |
| 枚举类型 | `PascalCase` | `TaskStatus`, `FocusState` |
| 枚举值 | `PascalCase` | `TaskStatus.Completed` |
| 接口 / 类型别名 | `PascalCase` | `UserProfile`, `TaskItem` |
| 文件/目录名 | `kebab-case` | `focus-timer.tsx`, `study-plan-card.tsx` |
| 自定义 Hook | `use + PascalCase` | `useLocalStorage`, `useTimer` |
| 数据库表名 | `snake_case` 复数 | `users`, `study_plans`, `focus_sessions` |
| 数据库列名 | `snake_case` | `user_id`, `created_at` |
| 环境变量 | `UPPER_SNAKE_CASE` | `NEXT_PUBLIC_SUPABASE_URL` |
| 路由路径 | `kebab-case` | `/study-plan`, `/focus-timer` |

### 1.3 布尔值命名

用 `is` / `has` / `should` / `can` 前缀：

```typescript
// ✅ 推荐
const isSubmitting = false
const hasError = true
const shouldAutoStart = false
const canEdit = true

// ❌ 不推荐
const submitting = false
const error = true
```

### 1.4 事件处理函数

用 `handle` 前缀 + 事件源：

```typescript
const handleSubmit = (e: FormEvent) => {}
const handleTimerComplete = () => {}
const handlePlanDelete = (id: string) => {}
```

---

## 2. TypeScript 规范

### 2.1 基础配置

`tsconfig.json` 中必须启用严格模式：

```json
{
  "compilerOptions": {
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "noImplicitReturns": true,
    "noFallthroughCasesInSwitch": true,
    "forceConsistentCasingInFileNames": true
  }
}
```

### 2.2 禁止使用 `any`

```typescript
// ❌ 禁止
const data: any = await fetchData()

// ✅ 推荐
const data: ApiResponse = await fetchData()

// 当类型确实未知时，使用 unknown
const input: unknown = JSON.parse(raw)
// 使用前必须类型断言
const config = input as Config
```

### 2.3 类型定义优先

**原则：** 先定义类型，再实现逻辑。

```typescript
// ✅ 推荐：类型定义在文件顶部
export interface StudyPlan {
  id: string
  userId: string
  title: string
  tasks: StudyTask[]
  createdAt: string
  updatedAt: string
}

export interface StudyTask {
  id: string
  content: string
  duration: number // 分钟
  completed: boolean
}
```

### 2.4 类型导出策略

- 共享类型放在 `@/types/` 目录下，按模块分文件。
- 组件私有类型定义在组件文件内，不导出。
- 所有 API 请求/响应必须有完整类型定义。

```typescript
// src/types/study.ts
export interface StudyPlan { ... }
export interface CreatePlanRequest { ... }
export interface UpdatePlanRequest { ... }
export interface PlanResponse { ... }
```

### 2.5 泛型使用

使用泛型提高复用性，避免类型过于宽泛：

```typescript
// ✅ 推荐
async function fetchData<T>(url: string): Promise<T> {
  const res = await fetch(url)
  return res.json()
}

const plan = await fetchData<StudyPlan>('/api/plans/1')
```

### 2.6 类型收窄

使用类型守卫收窄类型：

```typescript
function isStudyPlan(data: unknown): data is StudyPlan {
  return (
    typeof data === 'object' &&
    data !== null &&
    'id' in data &&
    'title' in data
  )
}
```

---

## 3. React 规范

### 3.1 组件定义

统一使用函数组件 + 显式 Props 类型：

```typescript
// ✅ 推荐
interface FocusTimerProps {
  initialDuration: number
  onComplete: () => void
  className?: string
}

export function FocusTimer({
  initialDuration,
  onComplete,
  className,
}: FocusTimerProps) {
  // ...
}

// ❌ 不推荐：默认导出匿名组件
export default function(props: any) { ... }
```

### 3.2 Hooks 规则

- 遵循 [React Hooks 规则](https://react.dev/reference/rules/rules-of-hooks)。
- 只在组件顶层调用 Hooks，不在条件/循环中调用。
- 自定义 Hooks 以 `use` 开头。

```typescript
// ✅ 自定义 Hook 示例
export function useTimer(initialSeconds: number) {
  const [seconds, setSeconds] = useState(initialSeconds)
  const [isRunning, setIsRunning] = useState(false)

  useEffect(() => {
    if (!isRunning) return
    const interval = setInterval(() => {
      setSeconds((s) => (s > 0 ? s - 1 : 0))
    }, 1000)
    return () => clearInterval(interval)
  }, [isRunning])

  return { seconds, isRunning, start, pause, reset }
}
```

### 3.3 状态提升

- 多个子组件共享的状态提升到最近的共同父组件。
- 避免 prop drilling 超过 3 层 —— 使用 Context 或状态管理工具。

```typescript
// ✅ 使用 Context 避免 prop drilling
const StudyContext = createContext<StudyContextType | null>(null)

export function StudyProvider({ children }: { children: ReactNode }) {
  const [plans, setPlans] = useState<StudyPlan[]>([])
  // ...
  return <StudyContext.Provider value={{ plans, setPlans }}>{children}</StudyContext.Provider>
}
```

### 3.4 单一职责原则

每个组件只做一件事。如果一个组件做多件事，拆分为子组件：

```typescript
// ✅ 拆分
export function StudyPlanPage() {
  return (
    <PageLayout>
      <PlanList />
      <CreatePlanForm />
      <ProgressChart />
    </PageLayout>
  )
}

// ❌ 不推荐：一个组件做所有事
export function StudyPlanPage() {
  // 渲染列表 + 表单 + 图表全部在同一个组件中
}
```

### 3.5 useEffect 依赖管理

- 始终列出所有依赖（使用 ESLint `react-hooks/exhaustive-deps`）。
- 避免将对象/函数作为依赖 —— 使用 `useCallback` / `useMemo`。

```typescript
// ✅ 推荐
const fetchPlans = useCallback(async () => {
  const data = await api.getPlans()
  setPlans(data)
}, [userId])

useEffect(() => {
  fetchPlans()
}, [fetchPlans])
```

### 3.6 条件渲染

使用三元运算符或早期返回，避免嵌套复杂：

```typescript
// ✅ 早期返回
if (isLoading) return <Spinner />
if (error) return <ErrorMessage message={error} />
if (!plans.length) return <EmptyState />

return <PlanList plans={plans} />
```

---

## 4. CSS 规范

### 4.1 样式方案优先级

1. **Tailwind Utility 类**（首选）
2. **shadcn/ui 主题变量**（UI 组件）
3. **内联 style**（仅限于动态计算的值）
4. **全局 CSS 变量**（主题色、断点等）
5. **自定义 CSS**（仅当 Tailwind 无法实现时）

### 4.2 Tailwind 使用规则

```typescript
// ✅ 推荐：直接使用 Tailwind 类
<div className="flex items-center justify-between rounded-lg bg-card p-4 shadow-sm">
  <span className="text-sm font-medium text-foreground">学习计划</span>
</div>

// ❌ 不推荐：大量内联样式
<div style={{ display: 'flex', alignItems: 'center', padding: '16px' }}>
```

### 4.3 主题变量

使用 shadcn/ui 主题变量，不硬编码颜色值：

```typescript
// ✅ 推荐
className="bg-primary text-primary-foreground hover:bg-primary/90"
className="text-muted-foreground"
className="border border-border"

// ❌ 不推荐
className="bg-blue-500 text-white"
```

### 4.4 响应式设计

使用 Tailwind 断点前缀，按 **移动端优先** 设计：

```typescript
// 移动端：单列 → 平板：两列 → 桌面：三列
className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
```

### 4.5 className 合并

使用 `cn()` 工具函数合并条件 class：

```typescript
import { cn } from '@/lib/utils'

<div className={cn(
  'rounded-lg p-4 transition-colors',
  isActive && 'bg-primary text-primary-foreground',
  className // 外部传入
)}>
```

---

## 5. 文件组织规范

### 5.1 目录结构

```
src/
├── app/                 # Next.js App Router 页面
│   ├── (auth)/          # 认证相关路由组
│   ├── (dashboard)/     # 主面板路由组
│   │   ├── page.tsx
│   │   ├── layout.tsx
│   │   ├── study-plan/
│   │   ├── focus-timer/
│   │   ├── ai-chat/
│   │   └── settings/
│   └── api/             # API 路由
├── components/          # 共享组件
│   ├── ui/              # shadcn/ui 组件
│   ├── layout/          # 布局组件
│   └── shared/          # 业务共享组件
├── hooks/               # 自定义 Hooks
├── lib/                 # 工具函数、API 客户端
├── types/               # 全局类型定义
├── store/               # 状态管理（Zustand）
├── styles/              # 全局样式
└── constants/           # 常量定义
```

### 5.2 组件文件组织

每个业务组件一个文件夹：

```
components/study-plan/
├── study-plan-card.tsx
├── study-plan-card.test.tsx    # 单元测试
├── study-plan-card.stories.tsx # Storybook（可选）
└── index.ts                    # 导出
```

### 5.3 导入顺序

按以下顺序分组，每组之间空一行：

1. React / Next.js 内置
2. 第三方库（shadcn/ui, Supabase, etc.）
3. 项目内部模块（`@/` 路径）
4. 相对路径导入（`../` `./`）
5. 类型导入
6. 样式文件

```typescript
// ✅ 推荐
import { useState, useCallback } from 'react'
import { useRouter } from 'next/navigation'

import { Button } from '@/components/ui/button'
import { createClient } from '@/lib/supabase/client'

import { StudyPlanCard } from './study-plan-card'

import type { StudyPlan } from '@/types/study'
```

### 5.4 导出规范

- 优先使用**具名导出**，避免默认导出。
- `index.ts` 只做重导出（re-export），不包含实现代码。

```typescript
// index.ts
export { StudyPlanCard } from './study-plan-card'
export type { StudyPlanCardProps } from './study-plan-card'
```

---

## 6. 注释规范

### 6.1 注释原则

- **少写注释，多写自描述代码。**
- 注释解释"为什么"（why），而不是"是什么"（what）。
- 代码本身应清晰地表达"是什么"和"怎么做"。

```typescript
// ❌ 不推荐：解释"是什么"
// 设置状态为加载中
setIsLoading(true)

// ✅ 推荐：代码本身自描述
// ✅ 推荐：注释解释"为什么"
// 使用 setTimeout 避免 React 批量更新合并导致闪烁
setTimeout(() => setIsLoading(true), 100)
```

### 6.2 JSDoc 规则

为**公共 API**（导出函数、组件 Props、类型定义）写 JSDoc：

```typescript
/**
 * 专注计时器组件
 *
 * @param initialDuration - 初始计时时长（分钟）
 * @param onComplete - 计时完成的回调
 * @param className - 外部样式类
 *
 * @example
 * <FocusTimer initialDuration={25} onComplete={() => alert('完成!')} />
 */
export interface FocusTimerProps {
  initialDuration: number
  onComplete: () => void
  className?: string
}
```

### 6.3 TODO / FIXME 规范

使用标准注释标记，附带负责人和 Issue 编号：

```typescript
// TODO(@jiaqi): 添加动画过渡效果 #42
// FIXME(2026-08): 这里在 iOS Safari 上有布局偏移问题
// HACK: 由于 shadcn/ui 的 Select 组件 bug，临时使用原生 select
```

---

## 7. 错误处理规范

### 7.1 分层错误处理策略

```
┌─────────────────────────────┐
│  UI 层：友好提示              │
│  ↓                           │
│  Service 层：错误转换 + 日志   │
│  ↓                           │
│  API 层：异常捕获 + 标准化响应  │
│  ↓                           │
│  数据层：Supabase/OpenAI 错误  │
└─────────────────────────────┘
```

### 7.2 API 层错误处理

所有 API 路由使用统一错误响应格式：

```typescript
// lib/api-error.ts
export class AppError extends Error {
  constructor(
    message: string,
    public statusCode: number = 500,
    public code?: string
  ) {
    super(message)
    this.name = 'AppError'
  }
}

// API 路由中的使用
export async function GET(request: Request) {
  try {
    const data = await getStudyPlans()
    return NextResponse.json(data)
  } catch (error) {
    if (error instanceof AppError) {
      return NextResponse.json(
        { error: error.message, code: error.code },
        { status: error.statusCode }
      )
    }
    return NextResponse.json(
      { error: '服务器内部错误' },
      { status: 500 }
    )
  }
}
```

### 7.3 UI 层错误处理

```typescript
// 页面级错误处理
export default function StudyPlanPage() {
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = useCallback(async () => {
    try {
      setError(null)
      await createPlan(data)
      toast.success('计划创建成功')
    } catch (err) {
      const message = err instanceof AppError ? err.message : '创建失败，请稍后重试'
      setError(message)
      toast.error(message)
      console.error('[StudyPlan] 创建失败:', err)
    }
  }, [data])

  if (error) return <ErrorAlert message={error} onRetry={() => setError(null)} />
  // ...
}
```

### 7.4 Supabase 错误处理

```typescript
import { PostgrestError } from '@supabase/supabase-js'

export function handleSupabaseError(error: PostgrestError | null): never {
  if (!error) throw new Error('未知数据库错误')

  switch (error.code) {
    case '23505':
      throw new AppError('数据已存在', 409, 'DUPLICATE')
    case '42501':
      throw new AppError('权限不足', 403, 'FORBIDDEN')
    default:
      throw new AppError('数据库操作失败', 500, 'DB_ERROR')
  }
}
```

### 7.5 OpenAI API 错误处理

```typescript
export async function callOpenAI(messages: Message[]) {
  try {
    const response = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages,
    })
    return response.choices[0]?.message?.content
  } catch (error) {
    if (error instanceof OpenAI.APIError) {
      switch (error.status) {
        case 429:
          throw new AppError('请求过于频繁，请稍后重试', 429, 'RATE_LIMIT')
        case 401:
          throw new AppError('API Key 配置错误', 401, 'AUTH_ERROR')
        default:
          throw new AppError('AI 服务暂时不可用', 503, 'AI_ERROR')
      }
    }
    throw error
  }
}
```

---

## 8. 性能规范

### 8.1 组件懒加载

使用 Next.js 动态导入实现路由级和组件级懒加载：

```typescript
import dynamic from 'next/dynamic'

// 路由级懒加载（Next.js App Router 默认支持）
// 组件级懒加载：大型或非首屏组件
const AIChat = dynamic(() => import('@/components/ai-chat'), {
  loading: () => <AIChatSkeleton />,
  ssr: false, // 非 SSR 组件
})
```

### 8.2 图片优化

```typescript
import Image from 'next/image'

// ✅ 推荐：使用 Next.js Image 组件
<Image
  src="/avatar.png"
  alt="用户头像"
  width={48}
  height={48}
  priority={false} // 首屏图片设为 true
  placeholder="blur" // 使用 blurDataURL
/>
```

### 8.3 避免不必要的渲染

```typescript
// ✅ useMemo：缓存计算结果
const sortedPlans = useMemo(
  () => [...plans].sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()),
  [plans]
)

// ✅ useCallback：缓存函数引用
const handleDelete = useCallback(
  async (id: string) => {
    await deletePlan(id)
    toast.success('已删除')
  },
  [deletePlan]
)

// ✅ React.memo：缓存组件
const PlanCard = React.memo(function PlanCard({ plan }: { plan: StudyPlan }) {
  return <div>{plan.title}</div>
})
```

### 8.4 列表性能

长列表使用虚拟滚动：

```typescript
// 列表项较多时（>100 条）使用虚拟滚动
import { useVirtualizer } from '@tanstack/react-virtual'
```

### 8.5 状态更新优化

```typescript
// ✅ 函数式更新（避免闭包陷阱）
setCount((prev) => prev + 1)

// ✅ 批量更新
const handleBatchUpdate = () => {
  // React 18 自动批量更新
  setCount((c) => c + 1)
  setFlag((f) => !f)
  setText('done')
}
```

### 8.6 PWA 性能

- 使用 Service Worker 缓存静态资源（Next.js 内置支持）。
- 关键 API 请求添加 SWR / React Query 缓存层。
- 离线时从 IndexedDB 读取数据（通过 `idb` 库）。

---

## 9. 代码风格自动化

### 9.1 工具配置

| 工具 | 用途 | 配置位置 |
|------|------|----------|
| ESLint | JS/TS 代码检查 | `eslint.config.js` |
| Prettier | 代码格式化 | `.prettierrc` |
| Husky | Git hooks | `.husky/` |
| lint-staged | 暂存文件检查 | `package.json` |

### 9.2 Prettier 配置

```json
{
  "semi": false,
  "singleQuote": true,
  "tabWidth": 2,
  "trailingComma": "all",
  "printWidth": 100,
  "endOfLine": "lf"
}
```

### 9.3 Git Hooks

```json
// package.json
{
  "lint-staged": {
    "*.{ts,tsx}": ["eslint --fix", "prettier --write"],
    "*.{md,json}": ["prettier --write"]
  }
}
```

---

## 10. 附录：快速检查清单

### 提交代码前

- [ ] 无 `any` 类型使用
- [ ] 无 `console.log`（允许 `console.error`）
- [ ] 所有功能函数已有类型定义
- [ ] 错误边界已覆盖（try-catch / ErrorBoundary）
- [ ] 组件 Props 已定义类型
- [ ] 无未使用的 import
- [ ] 无硬编码中文字符串（使用常量或国际化）
- [ ] 图片已使用 Next.js `Image` 组件
- [ ] 响应式布局已验证
- [ ] ESLint 通过，无报错无警告

### 代码审查要点

- 类型覆盖是否完整？
- 是否有潜在的竞态条件？
- 错误处理是否覆盖所有失败路径？
- 组件是否遵循单一职责？
- 是否有不必要的 re-render？

---

> 本文档将随项目迭代持续更新。
