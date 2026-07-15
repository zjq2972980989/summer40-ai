# Summer40 AI — 前端架构文档

> **项目名称**：Summer40 AI — AI暑假成长助手
> **技术栈**：Next.js 14 (App Router) + TypeScript + Tailwind CSS + shadcn/ui + Zustand + React Query + Recharts + PWA

---

## 1. 项目结构

```
summer40-ai/
├── app/                          # Next.js 14 App Router
│   ├── layout.tsx                # 根布局（Provider 包裹）
│   ├── page.tsx                  # 首页 / 重定向
│   ├── loading.tsx               # 全局加载状态
│   ├── error.tsx                 # 全局错误边界
│   ├── not-found.tsx             # 404 页面
│   ├── globals.css               # 全局样式（Tailwind + shadcn）
│   ├── (auth)/                   # 认证路由组
│   │   ├── login/page.tsx
│   │   ├── register/page.tsx
│   │   └── reset-password/page.tsx
│   ├── (dashboard)/              # 主应用路由组
│   │   ├── layout.tsx            # Dashboard 布局（侧边栏 + 顶栏）
│   │   ├── page.tsx              # 今日概览
│   │   ├── plan/
│   │   │   ├── page.tsx          # 计划页（日历 + 列表）
│   │   │   └── [date]/page.tsx   # 特定日期计划详情
│   │   ├── tasks/
│   │   │   ├── page.tsx          # 任务管理
│   │   │   └── [id]/page.tsx     # 任务详情
│   │   ├── focus/
│   │   │   ├── page.tsx          # 专注模式（番茄钟）
│   │   │   └── history/page.tsx  # 专注历史
│   │   ├── fitness/
│   │   │   ├── page.tsx          # 健身计划
│   │   │   └── records/page.tsx  # 健身记录
│   │   ├── diet/
│   │   │   ├── page.tsx          # 饮食记录
│   │   │   └── stats/page.tsx    # 饮食统计
│   │   ├── body/
│   │   │   └── page.tsx          # 身体指标
│   │   ├── stats/
│   │   │   ├── page.tsx          # 统计看板
│   │   │   └── trends/page.tsx   # 趋势分析
│   │   ├── ai/
│   │   │   └── page.tsx          # AI 助手对话
│   │   ├── settings/
│   │   │   └── page.tsx          # 个人设置
│   │   └── achievements/
│   │       └── page.tsx          # 成就系统
│   ├── api/                      # API Routes
│   │   └── v1/
│   │       ├── auth/
│   │       ├── plans/
│   │       ├── tasks/
│   │       ├── focus/
│   │       ├── fitness/
│   │       ├── ai/
│   │       ├── stats/
│   │       ├── diet/
│   │       └── body/
│   └── manifest.ts               # PWA Manifest
│
├── components/                   # 共享组件
│   ├── ui/                       # shadcn/ui 组件（自动生成）
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── dialog.tsx
│   │   ├── input.tsx
│   │   ├── select.tsx
│   │   ├── toast.tsx
│   │   ├── calendar.tsx
│   │   ├── progress.tsx
│   │   ├── tabs.tsx
│   │   ├── badge.tsx
│   │   ├── avatar.tsx
│   │   ├── sheet.tsx
│   │   └── ...
│   ├── layout/                   # 布局组件
│   │   ├── sidebar.tsx
│   │   ├── topbar.tsx
│   │   ├── mobile-nav.tsx
│   │   └── app-shell.tsx
│   ├── plan/                     # 计划相关组件
│   │   ├── daily-plan-card.tsx
│   │   ├── plan-calendar.tsx
│   │   ├── plan-list.tsx
│   │   └── create-plan-dialog.tsx
│   ├── task/                     # 任务相关组件
│   │   ├── task-card.tsx
│   │   ├── task-list.tsx
│   │   ├── task-check-in.tsx
│   │   ├── task-form.tsx
│   │   └── task-sortable.tsx
│   ├── focus/                    # 专注相关组件
│   │   ├── pomodoro-timer.tsx
│   │   ├── focus-stats.tsx
│   │   └── session-history.tsx
│   ├── fitness/                  # 健身相关组件
│   │   ├── exercise-card.tsx
│   │   ├── workout-log.tsx
│   │   └── exercise-library.tsx
│   ├── diet/                     # 饮食相关组件
│   │   ├── meal-card.tsx
│   │   ├── meal-form.tsx
│   │   ├── calorie-chart.tsx
│   │   └── water-tracker.tsx
│   ├── body/                     # 身体指标组件
│   │   ├── metrics-form.tsx
│   │   ├── metrics-chart.tsx
│   │   └── trend-indicator.tsx
│   ├── ai/                       # AI 对话组件
│   │   ├── chat-window.tsx
│   │   ├── chat-message.tsx
│   │   ├── chat-input.tsx
│   │   ├── suggestion-chips.tsx
│   │   └── plan-preview.tsx
│   ├── stats/                    # 统计组件
│   │   ├── stats-overview.tsx
│   │   ├── progress-chart.tsx
│   │   ├── calendar-heatmap.tsx
│   │   ├── subject-progress.tsx
│   │   └── trend-chart.tsx
│   └── shared/                   # 通用组件
│       ├── loading-spinner.tsx
│       ├── empty-state.tsx
│       ├── error-boundary.tsx
│       ├── confirm-dialog.tsx
│       ├── date-picker.tsx
│       └── page-header.tsx
│
├── hooks/                        # 自定义 Hooks
│   ├── use-auth.ts
│   ├── use-plan.ts
│   ├── use-tasks.ts
│   ├── use-focus.ts
│   ├── use-fitness.ts
│   ├── use-ai-chat.ts
│   ├── use-stats.ts
│   ├── use-diet.ts
│   ├── use-body-metrics.ts
│   ├── use-notifications.ts
│   ├── use-pomodoro.ts
│   └── use-debounce.ts
│
├── lib/                          # 工具库
│   ├── supabase/
│   │   ├── client.ts             # 浏览器客户端
│   │   ├── server.ts             # 服务端客户端
│   │   ├── admin.ts              # 管理员客户端
│   │   └── middleware.ts         # Next.js Middleware
│   ├── api/                      # API 客户端封装
│   │   ├── client.ts             # axios/fetch 封装
│   │   ├── auth.ts
│   │   ├── plans.ts
│   │   ├── tasks.ts
│   │   ├── focus.ts
│   │   ├── fitness.ts
│   │   ├── ai.ts
│   │   ├── stats.ts
│   │   ├── diet.ts
│   │   └── body.ts
│   ├── utils.ts                  # 通用工具函数
│   ├── validators.ts             # Zod 校验 schema
│   ├── constants.ts              # 常量定义
│   ├── types.ts                  # TypeScript 类型定义
│   └── formatters.ts             # 日期 / 数字格式化
│
├── stores/                       # Zustand 状态管理
│   ├── auth-store.ts
│   ├── plan-store.ts
│   ├── focus-store.ts
│   ├── ui-store.ts
│   └── settings-store.ts
│
├── providers/                    # React Context Provider
│   ├── auth-provider.tsx
│   ├── query-provider.tsx
│   ├── theme-provider.tsx
│   └── toast-provider.tsx
│
├── public/                       # 静态资源
│   ├── icons/
│   ├── images/
│   ├── sw.js                     # Service Worker
│   └── manifest.json
│
├── styles/                       # 额外样式
│   └── animations.css
│
├── middleware.ts                 # Next.js Middleware (Auth)
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
├── components.json               # shadcn/ui 配置
└── package.json
```

---

## 2. App Router 路由设计

### 2.1 路由结构

```
/                             → 重定向到 /plan/today（已登录）或 /login（未登录）
/login                        → 登录页
/register                     → 注册页
/reset-password               → 重置密码
/plan                         → 今日计划总览（默认视图）
/plan/[date]                  → 指定日期的计划详情
/tasks                        → 全部任务管理
/tasks/[id]                   → 任务详情 / 编辑
/focus                        → 专注模式（番茄钟）
/focus/history                → 专注历史记录
/fitness                      → 健身计划
/fitness/records              → 健身记录
/fitness/exercises            → 动作库
/diet                         → 饮食记录
/diet/stats                   → 饮食统计
/body                         → 身体指标
/stats                        → 统计看板
/stats/trends                 → 趋势分析
/ai                           → AI 助手
/settings                     → 个人设置
/achievements                 → 成就系统
```

### 2.2 路由组设计

使用两个路由组隔离认证和主应用：

```
(auth)/     → 公共页面，无 Sidebar
(dashboard)/ → 需登录，包含 Sidebar + Topbar
```

```typescript
// app/(dashboard)/layout.tsx
export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Topbar />
        <main className="flex-1 overflow-y-auto p-6">
          {children}
        </main>
      </div>
    </div>
  )
}
```

---

## 3. 状态管理方案

### 3.1 分层架构

```
┌──────────────────────────────────────────────────────┐
│                    UI 层 (Zustand)                     │
│  auth-store / ui-store / focus-store / settings-store  │
│  场景：全局 UI 状态、认证状态、专注计时、主题          │
├──────────────────────────────────────────────────────┤
│                数据层 (React Query)                    │
│  use-plan / use-tasks / use-stats / ...                │
│  场景：服务端数据获取、缓存、乐观更新、无效化          │
├──────────────────────────────────────────────────────┤
│                API 客户端层 (lib/api)                   │
│  封装 fetch/axios 请求，处理 Token 刷新、错误处理      │
├──────────────────────────────────────────────────────┤
│              Supabase 数据层 (lib/supabase)             │
│  直接 DB 查询 / 订阅，适用于实时数据                   │
└──────────────────────────────────────────────────────┘
```

### 3.2 Zustand Store 定义

```typescript
// stores/auth-store.ts
import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface AuthState {
  user: User | null
  session: Session | null
  isLoading: boolean
  setUser: (user: User | null) => void
  setSession: (session: Session | null) => void
  setLoading: (loading: boolean) => void
  logout: () => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      session: null,
      isLoading: true,
      setUser: (user) => set({ user }),
      setSession: (session) => set({ session }),
      setLoading: (isLoading) => set({ isLoading }),
      logout: () => set({ user: null, session: null }),
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({ session: state.session }),
    }
  )
)
```

```typescript
// stores/ui-store.ts
interface UIState {
  sidebarOpen: boolean
  toggleSidebar: () => void
  theme: 'light' | 'dark' | 'system'
  setTheme: (theme: 'light' | 'dark' | 'system') => void
  activeModal: string | null
  openModal: (id: string) => void
  closeModal: () => void
  // Toast 队列
  toasts: Toast[]
  addToast: (toast: Toast) => void
  removeToast: (id: string) => void
}
```

```typescript
// stores/focus-store.ts
interface FocusState {
  isActive: boolean
  currentSession: FocusSession | null
  remainingSeconds: number
  mode: 'focus' | 'break'
  cycles: number
  startFocus: (duration: number) => void
  pauseFocus: () => void
  resumeFocus: () => void
  stopFocus: () => void
  completeCycle: () => void
  tick: () => void
}
```

### 3.3 React Query 数据管理

```typescript
// hooks/use-plan.ts
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { plansApi } from '@/lib/api/plans'

export function useTodayPlan() {
  return useQuery({
    queryKey: ['plan', 'today'],
    queryFn: () => plansApi.getTodayPlan(),
    staleTime: 1000 * 60 * 5, // 5 分钟缓存
  })
}

export function usePlanByDate(date: string) {
  return useQuery({
    queryKey: ['plan', date],
    queryFn: () => plansApi.getPlanByDate(date),
    enabled: !!date,
  })
}

export function useCreatePlan() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (data: CreatePlanInput) => plansApi.createPlan(data),
    onSuccess: (_, variables) => {
      // 无效化相关缓存
      queryClient.invalidateQueries({ queryKey: ['plan', variables.date] })
      queryClient.invalidateQueries({ queryKey: ['plan', 'today'] })
      queryClient.invalidateQueries({ queryKey: ['stats', 'overview'] })
    },
  })
}
```

### 3.4 状态选择原则

| 状态类型 | 管理工具 | 示例 |
|----------|----------|------|
| 全局 UI 状态 | Zustand | 侧边栏展开/收起、主题、Modal 状态 |
| 认证状态 | Zustand + persist | 用户信息、Session |
| 实时本地状态 | Zustand | 番茄钟计时、输入框草稿 |
| 服务端数据 | React Query | 计划列表、任务、统计数据 |
| 表单状态 | React Hook Form | 创建/编辑表单 |
| URL 状态 | useSearchParams | 筛选参数、分页页码 |

---

## 4. 数据流架构

### 4.1 数据流示意图

```
┌──────────────┐     ┌──────────────┐     ┌──────────────┐
│   Component   │     │    Hook      │     │   API Layer   │
│   (UI)        │────▶│  (Logic)     │────▶│  (lib/api)    │
│               │     │              │     │              │
│               │◀────│              │◀────│              │
└──────────────┘     └──────────────┘     └──────┬───────┘
                                                  │
                                                  ▼
                                         ┌──────────────┐
                                         │  Supabase     │
                                         │  / OpenAI     │
                                         └──────────────┘
```

### 4.2 数据获取策略

| 策略 | 适用场景 | 实现方式 |
|------|----------|----------|
| SSR | 今日计划（SEO 不重要但首屏快） | `queryFn` + SSR |
| ISR | 动作库、静态内容 | `revalidate: 3600` |
| CSR | 对话、实时数据 | `useQuery` + `staleTime` |
| 乐观更新 | 任务打卡、排序 | `onMutate` 乐观更新 |
| 预取 | 日历视图、统计数据 | `queryClient.prefetchQuery` |
| 无限加载 | 历史记录 | `useInfiniteQuery` |
| 实时订阅 | 专注状态、消息提醒 | Supabase Realtime |

### 4.3 认证数据流

```
1. 用户登录 → Supabase Auth → JWT
2. JWT 存储在 Zustand (persist) + Cookie (middleware)
3. API 请求自动附加 Authorization Header
4. Token 过期 → Refresh Token 自动刷新
5. 刷新失败 → 清除 session → 重定向到 /login
```

```typescript
// lib/api/client.ts
import { useAuthStore } from '@/stores/auth-store'

const apiClient = {
  async fetch<T>(url: string, options?: RequestInit): Promise<T> {
    const session = useAuthStore.getState().session
    const headers = new Headers(options?.headers)

    if (session?.access_token) {
      headers.set('Authorization', `Bearer ${session.access_token}`)
    }

    const res = await fetch(url, { ...options, headers })

    if (res.status === 401) {
      // 尝试刷新 Token
      const refreshed = await refreshSession()
      if (refreshed) {
        return this.fetch(url, options)
      }
      // 刷新失败，跳转登录
      useAuthStore.getState().logout()
      window.location.href = '/login'
    }

    return res.json()
  }
}
```

---

## 5. 页面组件树

### 5.1 首页 / 今日概览

```
page.tsx (今日概览)
├── <GreetingSection>          # 个性化问候 + AI 建议
├── <TodayProgressBar>         # 今日学习/健身进度
├── <ActiveFocusTimer>         # 当前专注计时 (小窗)
│   └── <PomodoroTimer />
├── <TaskListPreview>          # 今日任务前 5 项
│   └── <TaskCard /> × N
├── <QuickStats>               # 快速统计卡片
│   ├── <StudyHoursCard />
│   ├── <FitnessCard />
│   └── <StreakCard />
├── <UpcomingReminders>        # 即将到来的提醒
└── <AiSuggestionWidget>       # AI 建议小部件
```

### 5.2 计划页

```
plan/page.tsx
├── <PlanHeader>               # 日期导航 + 创建按钮
├── <PlanCalendar />           # 月历视图 (热力图)
└── <PlanListView>
    ├── <DailyPlanCard>
    │   ├── <PlanMeta>         # 学习/健身时长
    │   ├── <TaskList>
    │   │   └── <TaskCard /> × N
    │   └── <AiSummary>        # AI 日总结
    └── ...
```

### 5.3 专注模式页

```
focus/page.tsx
├── <FocusHeader>              # 专注统计概览
├── <PomodoroTimer>            # 核心番茄钟
│   ├── <TimerDisplay>         # 倒计时显示
│   ├── <TimerControls>        # 开始/暂停/停止
│   ├── <CycleIndicator>       # 已完成周期数
│   └── <ModeToggle>           # 专注/休息切换
├── <TaskSelector>             # 当前焦点任务选择
├── <FocusStats>               # 今日专注统计
└── <SessionHistory>           # 最近会话列表
```

### 5.4 AI 助手页

```
ai/page.tsx
├── <ChatHeader>               # 对话标题 + 清空按钮
├── <ChatWindow>               # 消息列表 (虚拟滚动)
│   └── <ChatMessage> × N     # 消息气泡
│       ├── UserMessage       # 用户消息
│       └── AiMessage         # AI 回复 (Markdown 渲染)
│           └── <SuggestionChips />  # 快捷操作建议
├── <PlanPreview />            # AI 生成的计划预览卡片
├── <ChatInput>                # 输入框 + 发送按钮
│   └── <QuickActions>         # 快捷指令按钮
└── <TokenUsageBar>            # Token 用量指示
```

### 5.5 统计看板页

```
stats/page.tsx
├── <StatsHeader>              # 时间范围选择器
├── <StatsOverview>            # 概览卡片组
│   ├── <StudyHoursCard />
│   ├── <FitnessMinutesCard />
│   ├── <CompletionRateCard />
│   └── <StreakDaysCard />
├── <TrendChart />             # 学习时长趋势 (Recharts)
├── <CalendarHeatmap />        # 贡献热力图
├── <SubjectProgress />        # 学科进度
├── <FocusDistribution />      # 专注时间分布
└── <WeeklyComparison />       # 周对比
```

---

## 6. 性能优化策略

### 6.1 代码层面优化

```typescript
// 1. 动态导入 (Code Splitting)
const PomodoroTimer = dynamic(() => import('@/components/focus/pomodoro-timer'), {
  loading: () => <TimerSkeleton />,
  ssr: false, // 浏览器 API 依赖
})

// 2. 图片优化
import Image from 'next/image'
<Image src={avatar} alt="avatar" width={40} height={40} priority />

// 3. 使用 React.memo 减少不必要渲染
const TaskCard = React.memo(({ task }: { task: Task }) => {
  return <div>{/* ... */}</div>
})

// 4. 虚拟滚动（长列表）
import { Virtualizer } from '@tanstack/react-virtual'

// 5. Debounce 搜索/输入
const debouncedValue = useDebounce(inputValue, 300)
```

### 6.2 数据层面优化

| 策略 | 实现 | 说明 |
|------|------|------|
| React Query 缓存 | `staleTime: 5 * 60 * 1000` | 减少重复请求 |
| 乐观更新 | `onMutate` 提前更新 UI | 提升打卡响应速度 |
| 数据预取 | `prefetchQuery` 在 hover 时预加载 | 页面切换更快 |
| 无限滚动 | `useInfiniteQuery` | 历史记录分页加载 |
| 请求合并 | 批量 API 请求 | 减少网络开销 |
| 缓存持久化 | `persistQueryClient` | 离线复用缓存 |

### 6.3 渲染优化

```typescript
// next.config.js
const nextConfig = {
  images: {
    domains: ['your-supabase-project.supabase.co'],
  },
  // 启用 PWA
  // 通过 next-pwa 或 PWA 插件配置
  experimental: {
    optimizePackageImports: ['@radix-ui/react-icons', 'lucide-react'],
  },
}

// 使用 Streaming SSR
// app/(dashboard)/plan/page.tsx
export default function PlanPage() {
  return (
    <Suspense fallback={<PlanSkeleton />}>
      <PlanContent />
    </Suspense>
  )
}
```

### 6.4 性能指标目标

| 指标 | 目标值 | 衡量方式 |
|------|--------|----------|
| LCP (最大内容绘制) | < 2.5s | Lighthouse |
| FCP (首次内容绘制) | < 1.8s | Lighthouse |
| TTI (可交互时间) | < 3.0s | Lighthouse |
| 首次加载 JS 体积 | < 200KB | bundle-analyzer |
| API 响应时间 P95 | < 500ms | 服务端监控 |
| 动画帧率 | 60fps | Chrome DevTools |

---

## 7. PWA 配置

### 7.1 配置清单

```json
// public/manifest.json
{
  "name": "Summer40 AI - 暑假成长助手",
  "short_name": "Summer40",
  "description": "AI 驱动的暑假学习与健身成长助手",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#ffffff",
  "theme_color": "#6366f1",
  "orientation": "portrait",
  "icons": [
    {
      "src": "/icons/icon-72x72.png",
      "sizes": "72x72",
      "type": "image/png"
    },
    {
      "src": "/icons/icon-96x96.png",
      "sizes": "96x96",
      "type": "image/png"
    },
    {
      "src": "/icons/icon-128x128.png",
      "sizes": "128x128",
      "type": "image/png"
    },
    {
      "src": "/icons/icon-144x144.png",
      "sizes": "144x144",
      "type": "image/png"
    },
    {
      "src": "/icons/icon-152x152.png",
      "sizes": "152x152",
      "type": "image/png"
    },
    {
      "src": "/icons/icon-192x192.png",
      "sizes": "192x192",
      "type": "image/png"
    },
    {
      "src": "/icons/icon-384x384.png",
      "sizes": "384x384",
      "type": "image/png"
    },
    {
      "src": "/icons/icon-512x512.png",
      "sizes": "512x512",
      "type": "image/png",
      "purpose": "maskable"
    }
  ],
  "categories": ["education", "health", "productivity"],
  "lang": "zh-CN"
}
```

### 7.2 Service Worker 核心策略

```javascript
// public/sw.js (通过 next-pwa 自动生成)
// 缓存策略：

const CACHE_STRATEGIES = {
  // 1. 静态资源 — Cache First
  '/(_next/static|icons|fonts)/': 'CacheFirst',

  // 2. 页面导航 — Network First（fallback 到缓存）
  '/': 'NetworkFirst',

  // 3. API 请求 — Network Only
  '/api/': 'NetworkOnly',

  // 4. 头像/图片 — Cache First（更新时后台刷新）
  '/(supabase|images)/': 'StaleWhileRevalidate',
}
```

### 7.3 PWA 功能清单

| 功能 | 实现 | 说明 |
|------|------|------|
| 离线支持 | Service Worker + Cache API | 离线可查看最近加载的页面 |
| 添加到主屏幕 | Manifest + `beforeinstallprompt` | 类原生 App 体验 |
| 推送通知 | Web Push API | 定时提醒学习/健身 |
| 后台同步 | Background Sync API | 离线时的数据同步 |
| 主题色 | Theme Color Meta | 沉浸式状态栏 |
| 快速启动 | 缓存优化 + 代码分割 | 秒级启动 |

### 7.4 PWA 安装引导

```typescript
// components/pwa-install-prompt.tsx
'use client'

import { useEffect, useState } from 'react'

export function PwaInstallPrompt() {
  const [deferredPrompt, setDeferredPrompt] = useState<Event | null>(null)
  const [showPrompt, setShowPrompt] = useState(false)

  useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault()
      setDeferredPrompt(e)
      setShowPrompt(true)
    }

    window.addEventListener('beforeinstallprompt', handler)
    return () => window.removeEventListener('beforeinstallprompt', handler)
  }, [])

  const handleInstall = async () => {
    if (!deferredPrompt) return
    ;(deferredPrompt as any).prompt()
    const { outcome } = await (deferredPrompt as any).userChoice
    if (outcome === 'accepted') {
      console.log('用户接受了 PWA 安装')
    }
    setDeferredPrompt(null)
    setShowPrompt(false)
  }

  if (!showPrompt) return null

  return <InstallBanner onInstall={handleInstall} onDismiss={() => setShowPrompt(false)} />
}
```

---

## 8. 关键第三方库选型

| 库 | 用途 | 版本建议 |
|----|------|----------|
| next | 框架 | ^14.2 |
| react | UI 库 | ^18.3 |
| typescript | 类型系统 | ^5.4 |
| tailwindcss | CSS 框架 | ^3.4 |
| @radix-ui/* | 无头 UI 组件 | latest |
| shadcn/ui | UI 组件集合 | latest |
| zustand | 状态管理 | ^4.5 |
| @tanstack/react-query | 服务端状态 | ^5.x |
| supabase-js | 数据库/认证 SDK | ^2.x |
| openai-edge | AI API | latest |
| recharts | 图表库 | ^2.10 |
| react-hook-form | 表单管理 | ^7.x |
| zod | 数据验证 | ^3.x |
| date-fns | 日期处理 | ^3.x |
| @tanstack/react-virtual | 虚拟滚动 | ^3.x |
| next-pwa / @serwist/next | PWA 支持 | latest |
| lucide-react | 图标库 | latest |

---

## 9. 构建与部署

### 9.1 构建配置

```bash
# 开发环境
npm run dev

# 生产构建
npm run build

# 分析包大小
ANALYZE=true npm run build

# 代码检查
npm run lint
npm run type-check
```

### 9.2 环境变量

```bash
# .env.local
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
OPENAI_API_KEY=sk-your-key
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 9.3 部署平台

推荐部署平台：Vercel（一键部署 Next.js）

```bash
# Vercel 部署配置
vercel --prod

# 环境变量配置
vercel env add NEXT_PUBLIC_SUPABASE_URL
vercel env add NEXT_PUBLIC_SUPABASE_ANON_KEY
vercel env add OPENAI_API_KEY
```

---

## 10. 组件开发规范

### 10.1 命名约定

- 组件文件：PascalCase，如 `TaskCard.tsx`
- Hook 文件：camelCase，以 `use` 开头
- 工具函数：camelCase
- 类型定义：接口用 `I` 前缀（可选），类型用 `T` 前缀
- 常量：大写蛇形 `STUDY_TYPES`

### 10.2 组件结构模板

```typescript
// components/task/task-card.tsx
'use client'

import { Task } from '@/lib/types'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { useCheckInTask } from '@/hooks/use-tasks'

interface TaskCardProps {
  task: Task
  onEdit?: (task: Task) => void
  className?: string
}

export function TaskCard({ task, onEdit, className }: TaskCardProps) {
  const checkInMutation = useCheckInTask()

  const handleCheckIn = async () => {
    await checkInMutation.mutateAsync({
      taskId: task.id,
      status: 'done',
      actualMinutes: task.estimated_minutes,
    })
  }

  return (
    <Card className={className}>
      <CardHeader>
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold">{task.title}</h3>
          <Badge variant={task.priority === 1 ? 'destructive' : 'secondary'}>
            P{task.priority}
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">{task.description}</p>
        <div className="mt-2 flex items-center gap-4 text-sm">
          <span>预计: {task.estimated_minutes}分钟</span>
          {task.status === 'done' && <span>实际: {task.actual_minutes}分钟</span>}
        </div>
      </CardContent>
    </Card>
  )
}
```

### 10.3 样式规范

- 统一使用 Tailwind CSS 类名
- 自定义样式在 `globals.css` 中通过 `@layer` 定义
- 颜色变量通过 CSS 自定义属性，支持 Light/Dark 模式
- 间距使用 Tailwind 预设 (p-4, gap-2 等)
- 响应式断点：sm(640) / md(768) / lg(1024) / xl(1280)

```css
/* app/globals.css */
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
    --background: 0 0% 100%;
    --foreground: 222.2 84% 4.9%;
    --card: 0 0% 100%;
    --primary: 239 84% 67%;
    --primary-foreground: 210 40% 98%;
    /* ... shadcn/ui 默认变量 */
  }

  .dark {
    --background: 222.2 84% 4.9%;
    --foreground: 210 40% 98%;
    /* ... dark 模式变量 */
  }
}
```

---

## 11. 错误处理与边界

### 11.1 全局错误边界

```typescript
// app/error.tsx
'use client'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[50vh] gap-4">
      <h2 className="text-2xl font-bold">出错了 !</h2>
      <p className="text-muted-foreground">{error.message}</p>
      <Button onClick={reset}>重试</Button>
    </div>
  )
}
```

### 11.2 React Query 错误处理

```typescript
// providers/query-provider.tsx
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 2,
      retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 10000),
      staleTime: 1000 * 60 * 5,
      refetchOnWindowFocus: false,
    },
    mutations: {
      onError: (error) => {
        toast({
          title: '操作失败',
          description: error instanceof Error ? error.message : '请稍后重试',
          variant: 'destructive',
        })
      },
    },
  },
})
```

---

## 12. TypeScript 类型系统

```typescript
// lib/types.ts

// ===== 核心类型 =====
export interface User {
  id: string
  email: string
  name: string | null
  avatar_url: string | null
  created_at: string
}

export interface DailyPlan {
  id: string
  user_id: string
  date: string
  total_study_minutes: number
  total_fitness_minutes: number
  status: 'active' | 'completed' | 'cancelled'
  ai_summary: string | null
  tasks: Task[]
}

export interface Task {
  id: string
  plan_id: string
  type: 'study' | 'fitness'
  title: string
  description: string | null
  estimated_minutes: number
  actual_minutes: number
  priority: 1 | 2 | 3
  status: 'todo' | 'in_progress' | 'done' | 'skipped'
  sort_order: number
  category: string | null
  subject: string | null
  resource_url: string | null
  resource_type: string | null
  completed_at: string | null
  created_at: string
}

export interface FocusSession {
  id: string
  task_id: string
  task_title?: string
  started_at: string
  ended_at: string | null
  duration_minutes: number
  status: 'active' | 'completed' | 'interrupted'
  interruptions: number
}

export interface AiMessage {
  id: string
  role: 'user' | 'assistant' | 'system'
  content: string
  message_type: 'chat' | 'suggestion' | 'schedule' | 'summary'
  created_at: string
}

export interface BodyMetrics {
  id: string
  date: string
  weight: number | null
  waist_circumference: number | null
  hip_circumference: number | null
  body_fat_percentage: number | null
}

export interface MealFood {
  name: string
  amount: string
  calories: number
  protein: number
  carbs: number
  fat: number
}

export interface Meal {
  id: string
  date: string
  meal_type: 'breakfast' | 'lunch' | 'dinner' | 'snack'
  foods: MealFood[]
  total_calories: number
  notes: string | null
  image_url: string | null
}

// ===== API 响应类型 =====
export interface ApiResponse<T> {
  code: number
  data: T
  message: string
}

export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  page_size: number
}

// ===== 统计类型 =====
export interface StatsOverview {
  today: TodayStats
  weekly: WeeklyStats
  all_time: AllTimeStats
}

export interface TrendPoint {
  date: string
  value: number
}
```

---

## 13. 测试策略

| 层级 | 工具 | 覆盖范围 |
|------|------|----------|
| 单元测试 | Vitest + Testing Library | Hooks、工具函数、Store |
| 组件测试 | Vitest + Storybook | UI 组件 |
| 集成测试 | Playwright | 页面流程、API 调用 |
| E2E 测试 | Playwright | 核心用户旅程 |

```typescript
// hooks/__tests__/use-plan.test.ts
import { renderHook, waitFor } from '@testing-library/react'
import { useTodayPlan } from '../use-plan'

// 测试示例
describe('useTodayPlan', () => {
  it('should return today plan data', async () => {
    const { result } = renderHook(() => useTodayPlan())

    await waitFor(() => expect(result.current.isSuccess).toBe(true))
    expect(result.current.data).toBeDefined()
  })
})
```

---

> **文档版本**：v1.0
> **最后更新**：2026-07-16
> **维护人**：Summer40 AI Team
