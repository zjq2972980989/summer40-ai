# Summer40 AI — Codex 开发指南

> 版本：v1.0 | 最后更新：2026-07-16  
> 用途：指导 Codex AI 编程助手高效开发 Summer40 项目  
> 适用：全生命周期（v0.1 MVP → v2.0 进阶）

---

## 目录

1. [项目上下文模板](#1-项目上下文模板)
2. [页面开发 Prompt](#2-页面开发-prompt)
3. [组件开发 Prompt](#3-组件开发-prompt)
4. [Bug 修复 Prompt](#4-bug-修复-prompt)
5. [数据库变更 Prompt](#5-数据库变更-prompt)
6. [AI 功能开发 Prompt](#6-ai-功能开发-prompt)
7. [状态管理 Prompt](#7-状态管理-prompt)
8. [代码审查清单](#8-代码审查清单)
9. [开发工作流速查](#9-开发工作流速查)

---

## 1. 项目上下文模板

### 1.1 完整上下文模板

每次开始新的开发会话前，将以下模板填入 Codex，确保 AI 理解项目全貌：

```
## 项目背景

Summer40 AI 是一个 AI 驱动的暑假成长助手，为大学生（钟佳琪，20岁）提供学习计划、
专注计时、AI 对话、健身记录、饮食记录等一站式假期管理工具。

## 技术栈

- 框架：Next.js 14 (App Router)
- 语言：TypeScript (strict mode)
- 样式：Tailwind CSS + shadcn/ui
- 数据库：Supabase（PostgreSQL）
- AI：OpenAI API (GPT-4o-mini)
- 离线：PWA (Service Worker + IndexedDB)
- 部署：Vercel

## 项目结构

src/
├── app/                 # 页面（App Router）
│   ├── (auth)/          # 认证路由组
│   ├── (dashboard)/     # 主应用路由组
│   │   ├── page.tsx                # 首页看板
│   │   ├── study-plan/             # 学习计划
│   │   ├── focus-timer/            # 专注计时
│   │   ├── ai-chat/                # AI 对话
│   │   ├── stats/                  # 统计
│   │   ├── study/                  # 学习记录
│   │   ├── fitness/                # 健身
│   │   └── diet/                   # 饮食
│   └── api/             # API 路由
├── components/          # 共享组件
│   ├── ui/              # shadcn/ui
│   ├── layout/          # 布局组件
│   └── shared/          # 业务共享组件
├── hooks/               # 自定义 Hooks
├── lib/                 # 工具函数
│   ├── supabase/        # Supabase 客户端
│   ├── openai/          # OpenAI 客户端
│   └── utils.ts         # 通用工具
├── types/               # 类型定义
├── store/               # Zustand 状态管理
├── constants/           # 常量
└── styles/              # 全局样式

## 命名规范

- 组件：PascalCase 文件名 kebab-case
- 函数/变量：camelCase
- 常量：UPPER_SNAKE_CASE
- 类型/接口：PascalCase
- Props 类型：ComponentName + Props

## 代码规范

- 函数组件，显式 Props 类型
- 具名导出优先
- 使用 cn() 合并 className
- 使用 useCallback / useMemo 优化性能
- 所有 try-catch 必须有友好的用户提示

## 当前开发阶段

当前处于 [v0.1/v0.2/v1.0/v2.0]，本次任务聚焦于 [具体模块]。
```

### 1.2 快速上下文（简短版）

当会话较短时，使用精简上下文：

```
Summer40 AI — 大学生暑假成长助手
技术栈：Next.js 14 + TS(strict) + Tailwind + shadcn/ui + Supabase + OpenAI + PWA
结构：src/app/(auth|dashboard)/, src/components/{ui,layout,shared}/, src/hooks/, src/lib/, src/types/
规范：具名导出、PascalCase组件、camelCase函数、UPPER_SNAKE常量、cn()合并class、try-catch+友好提示
当前阶段：[v0.1/v0.2/v1.0/v2.0]
```

---

## 2. 页面开发 Prompt

### 2.1 模板

```
## 角色
你是 Summer40 AI 项目的资深 Next.js 全栈开发者。

## 上下文
项目：AI 暑假成长助手
技术栈：Next.js 14 (App Router) + TypeScript strict + Tailwind CSS + shadcn/ui + Supabase
当前阶段：[版本号]

## 任务
创建/修改 [页面路径] 页面。

## 功能需求
1. [需求 1]
2. [需求 2]
3. [需求 3]

## UI 要求
- 使用 shadcn/ui 组件（Card, Button, Input, Dialog, Toast, etc.）
- 移动端优先响应式设计
- 暗色模式支持
- 加载状态展示骨架屏
- 空状态展示友好提示

## 数据流
- 数据来源：[Supabase 表 / localStorage / API]
- 操作类型：CRUD 中的 [C/R/U/D]
- 状态管理：[Zustand store / React Context / 本地 state]

## 约束
- 严格类型，禁止 any
- 所有异步操作有 Loading 和 Error 状态
- 所有用户操作有 Toast 反馈
- 遵循项目目录结构和命名规范
- 使用 cn() 工具函数

## 输出格式
- 列出需要创建/修改的文件
- 每个文件提供完整代码
- 附上关键类型定义
```

### 2.2 示例：创建学习计划页面

```
## 角色
你是 Summer40 AI 项目的资深 Next.js 全栈开发者。

## 上下文
项目：AI 暑假成长助手
技术栈：Next.js 14 (App Router) + TypeScript strict + Tailwind CSS + shadcn/ui + Supabase
当前阶段：v0.1 MVP

## 任务
创建 /study-plan 页面。

## 功能需求
1. 展示今日学习计划列表，每条显示：标题、任务数、完成进度（百分比）
2. 点击"新建计划"按钮弹出 Dialog，输入标题和添加任务
3. 每个任务可勾选完成/取消，自动更新进度
4. 支持删除计划和单个任务（带确认弹窗）
5. 计划卡片支持拖拽排序

## UI 要求
- 使用 shadcn/ui 组件
- 移动端优先
- 暗色模式支持
- 空状态：显示"今天还没有学习计划，开始创建吧！"
- 加载状态：骨架屏

## 数据流
- 数据来源：localStorage（v0.1 阶段）
- 操作类型：增删改查 + 排序
- 状态管理：自定义 useStudyPlan Hook

## 约束
- 严格类型，禁止 any
- Loading 和 Error 状态
- Toast 反馈
- 项目命名规范
```

---

## 3. 组件开发 Prompt

### 3.1 模板

```
## 角色
你是 Summer40 AI 项目的前端开发者，专注于 UI 组件开发。

## 上下文
技术栈：React 18 + TypeScript + Tailwind CSS + shadcn/ui

## 任务
创建 [组件名称] 组件。

## Props 定义
```typescript
interface [ComponentName]Props {
  // 在此定义 Props
}
```

## 功能要求
1. [要求 1]
2. [要求 2]

## 状态覆盖
| 状态 | 行为 |
|------|------|
| 加载中 | [组件展示] |
| 空状态 | [组件展示] |
| 错误 | [组件展示] |
| 正常 | [组件展示] |
| 边界 | [组件展示] |

## 约束
- shadcn/ui 组件优先
- 支持 className 透传（cn() 工具）
- 响应式设计
```

### 3.2 示例：创建进度环组件

```
## 角色
你是 Summer40 AI 项目的前端开发者，专注于 UI 组件开发。

## 任务
创建 ProgressCircle 组件，用于首页和统计页展示完成率。

## Props 定义
```typescript
interface ProgressCircleProps {
  value: number        // 0-100 的百分比
  size?: number        // 默认 120px
  strokeWidth?: number // 默认 8px
  label?: string       // 中心文字
  color?: string       // 进度颜色，默认 primary
  className?: string
}
```

## 功能要求
1. SVG 环形进度条，动画过渡
2. 中心显示百分比数字 + 可选 label
3. 颜色渐变支持
4. 0% 和 100% 的边界处理

## 状态覆盖
- 加载中：灰色骨架环
- 0%：空灰色环
- 100%：满色环 + 完成动画
```

---

## 4. Bug 修复 Prompt

### 4.1 模板

```
## 角色
你是 Summer40 AI 项目的调试专家。

## Bug 描述
[详细描述 bug 的现象、复现步骤、预期行为 vs 实际行为]

## 相关代码
```
[粘贴相关代码片段或文件路径]
```

## 错误信息
```
[粘贴控制台错误、网络请求错误等]
```

## 环境信息
- 浏览器：[Chrome / Safari / 移动端]
- 网络状态：[在线 / 离线]
- 数据状态：[有数据 / 空数据 / 异常数据]

## 排查方向
1. [可能的根因 1]
2. [可能的根因 2]

## 约束
- 最小改动原则
- 修改后不引入新的问题
- 附带测试说明
```

### 4.2 示例

```
## Bug 描述
专注计时器在浏览器切到后台标签页后，倒计时速度变慢。
预期 25 分钟的实际时间可能需要 30 分钟以上。

## 相关代码
src/hooks/use-timer.ts
src/components/focus-timer/focus-timer.tsx

## 环境信息
- 浏览器：Chrome / Safari
- 网络状态：在线

## 排查方向
1. 浏览器后台标签页节流 setInterval
2. 使用 Date.now() 差值计算替代固定间隔计数

## 约束
- 最小改动
- 不破坏现有开始/暂停/重置逻辑
```

---

## 5. 数据库变更 Prompt

### 5.1 模板

```
## 角色
你是 Summer40 AI 项目的数据库架构师。

## 上下文
数据库：Supabase (PostgreSQL)
ORM：Supabase JS Client（无 ORM，直接 SQL + SDK）

## 变更需求
[描述需要创建/修改的表或策略]

## 表结构设计

表名：[table_name]

| 列名 | 类型 | 约束 | 说明 |
|------|------|------|------|
| id | uuid | PK, default gen_random_uuid() | 主键 |
| user_id | uuid | FK → auth.users, NOT NULL | 用户 ID |
| created_at | timestamptz | default now() | 创建时间 |
| updated_at | timestamptz | default now() | 更新时间 |

## 索引
- [索引 1]
- [索引 2]

## RLS 策略
- [策略 1]
- [策略 2]

## 输出格式
1. SQL 迁移脚本
2. TypeScript 类型定义
3. Supabase Client 查询示例
```

### 5.2 示例：创建学习计划表

```
## 角色
你是 Summer40 AI 项目的数据库架构师。

## 变更需求
创建 study_plans 表，存储用户的学习计划。

## 表结构设计

表名：study_plans

| 列名 | 类型 | 约束 | 说明 |
|------|------|------|------|
| id | uuid | PK | 主键 |
| user_id | uuid | FK → auth.users, NOT NULL | 用户 ID |
| title | text | NOT NULL | 计划标题 |
| description | text | nullable | 计划描述 |
| date | date | NOT NULL | 计划日期 |
| sort_order | integer | default 0 | 排序 |
| created_at | timestamptz | default now() | |
| updated_at | timestamptz | default now() | |

表名：study_tasks

| 列名 | 类型 | 约束 | 说明 |
|------|------|------|------|
| id | uuid | PK | |
| plan_id | uuid | FK → study_plans(id) ON DELETE CASCADE | |
| content | text | NOT NULL | 任务内容 |
| duration | integer | nullable | 预计时长（分钟）|
| completed | boolean | default false | |
| sort_order | integer | default 0 | |
| created_at | timestamptz | | |

## RLS 策略
```sql
-- 用户只能看到自己的计划
CREATE POLICY "Users can view own plans"
ON study_plans FOR SELECT
USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own plans"
ON study_plans FOR INSERT
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own plans"
ON study_plans FOR UPDATE
USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own plans"
ON study_plans FOR DELETE
USING (auth.uid() = user_id);
```

## 类型定义
```typescript
export interface StudyPlan {
  id: string
  userId: string
  title: string
  description?: string
  date: string
  sortOrder: number
  tasks: StudyTask[]
  createdAt: string
  updatedAt: string
}

export interface StudyTask {
  id: string
  planId: string
  content: string
  duration?: number
  completed: boolean
  sortOrder: number
}
```
```

---

## 6. AI 功能开发 Prompt

### 6.1 模板

```
## 角色
你是 Summer40 AI 项目的 AI 集成专家。

## 上下文
AI 服务：OpenAI API (GPT-4o-mini)
集成方式：Next.js API Route → OpenAI SDK → Server-Sent Events (SSE)
Token 限制：每次请求最大 4096 tokens

## 任务
[描述 AI 功能的详细需求]

## Prompt 设计

系统 Prompt：
```
[粘贴系统 Prompt 内容]
```

用户 Prompt 模板：
```
[粘贴用户 Prompt 模板，标注变量 {{variable}}]
```

## 功能要求
1. [要求 1]
2. [要求 2]

## 输出格式
- Streaming response（打字机效果）
- 前端解析 SSE 流

## 错误处理
| 错误类型 | 用户提示 | 系统日志 |
|----------|----------|----------|
| 429 Rate Limit | "请求太频繁了，休息一下再聊吧" | warn |
| 401 Unauthorized | "AI 服务配置异常，请联系管理员" | error |
| 500 Server | "AI 暂时不在线，稍后再试" | error |
| Timeout | "回复太长了，我简化一下" | info |

## 约束
- API Key 从环境变量读取（SERVER_SIDE）
- 所有请求记录日志
- 设置请求超时（30s）
```

### 6.2 示例：AI 每日总结

```
## 角色
你是 Summer40 AI 项目的 AI 集成专家。

## 任务
开发"AI 每日总结"功能，每晚自动生成用户当天的学习/健身/饮食总结。
触发方式：用户点击"生成总结"按钮，或在设定时间自动触发。

## Prompt 设计

系统 Prompt：
```
你是一个温暖、有耐心的 AI 学习助手，名为 Summer。
你的用户是 20 岁的大学生钟佳琪。
今天是 {{current_date}}，请根据她今天的数据生成一份总结。
语气亲切自然，像学姐在聊天。使用中文简体。
```

用户 Prompt 模板：
```
以下是 {{user_name}} 今天（{{date}}）的数据：

📚 学习记录：
- 学习计划：{{plan_summary}}
- 完成任务：{{completed_tasks}}/{{total_tasks}} 个
- 专注时长：{{focus_minutes}} 分钟
- 专注次数：{{focus_sessions}} 次

💪 健身记录：
- 运动项目：{{workouts}}
- 总时长：{{workout_minutes}} 分钟

🍽 饮食记录：
- 早餐：{{breakfast}}
- 午餐：{{lunch}}
- 晚餐：{{dinner}}
- 总热量：{{calories}} kcal

请生成：
1. 今日概括（一句话）
2. 学习表现评价
3. 健康生活评价（健身+饮食）
4. 明日建议（1-2条可操作建议）
5. 一句鼓励的话
```

## 输出格式
- 使用 Markdown SSE 流式输出
- 前端用 marked + tailwind 渲染
```

---

## 7. 状态管理 Prompt

### 7.1 模板

```
## 角色
你是 Summer40 AI 项目的状态管理专家。

## 上下文
状态管理方案：Zustand + React Query (TanStack Query)

## 任务
为 [模块名] 模块设计状态管理方案。

## 需求分析
- 全局状态：[列出需要全局共享的状态]
- 服务端状态：[列出需要从 API 获取的状态]
- 本地 UI 状态：[列出只属于组件内部的状态]

## Zustand Store 设计
```typescript
interface [ModuleName]Store {
  // 状态
  // 操作
}
```

## React Query 设计
| Query Key | 端点 | 缓存时间 | 说明 |
|-----------|------|----------|------|
| [...] | ... | ... | ... |

## 约束
- Zustand 管理客户端状态（主题、侧边栏、当前选中项等）
- React Query 管理服务端状态（数据获取、缓存、失效）
- 避免 store 和 query 状态重复
```

### 7.2 示例：专注计时器状态管理

```
## 角色
你是 Summer40 AI 项目的状态管理专家。

## 任务
为专注计时器模块设计状态管理方案。

## 需求分析
- 全局状态：无（计时器状态是页面级的）
- 服务端状态：专注记录列表（需持久化）
- 本地 UI 状态：计时器运行状态、当前剩余时间、当前任务选择

## 设计决策
专注计时器使用本地 state + 自定义 Hook：
- useTimer Hook 管理计时逻辑
- 专注记录完成后写入存储
- 不需要 Zustand store

## useTimer Hook 设计
```typescript
interface UseTimerOptions {
  initialMinutes?: number // 默认 25
  onComplete?: () => void // 完成回调
}

interface UseTimerReturn {
  seconds: number         // 剩余秒数
  totalSeconds: number    // 总秒数
  isRunning: boolean      // 是否运行中
  isBreak: boolean        // 是否休息时间
  start: () => void       // 开始
  pause: () => void       // 暂停
  reset: () => void       // 重置
  skipBreak: () => void   // 跳过休息
}
```

## 约束
- 使用 Date.now() 差值计算（避免后台标签页节流问题）
- Pomodoro 周期：25min 专注 → 5min 休息
- 每 4 个周期后长休息 15min
```

---

## 8. 代码审查清单

使用以下 Prompt 让 Codex 进行代码审查：

```
## 角色
你是 Summer40 AI 项目的代码审查专家。

## 审查文件
[文件路径列表]

## 审查重点
1. 类型安全：有无 any 类型？类型定义是否完整？
2. 错误处理：所有异步操作是否有 try-catch？用户是否能看到友好提示？
3. 性能：有无不必要的 re-render？大计算量是否使用 useMemo/useCallback？
4. 可维护性：组件是否单一职责？命名是否自描述？逻辑是否清晰？
5. 安全性：用户输入是否有 sanitize？Supabase RLS 是否已配置？
6. 代码风格：是否符合项目规范？

## 输出格式
| 严重级别 | 文件 | 行号 | 问题 | 建议 |
|----------|------|------|------|------|
| Critical | file.ts | 42 | ... | ... |
| Major | file.ts | 87 | ... | ... |
| Minor | file.ts | 103 | ... | ... |

级别定义：
- Critical：可能导致崩溃或数据丢失
- Major：影响功能正确性或可维护性
- Minor：样式或代码风格问题
```

---

## 9. 开发工作流速查

### 9.1 日常开发流程

```
1. 告诉 Codex 当前阶段（v0.1/v0.2/v1.0/v2.0）
2. 提供项目上下文（简版或完整版）
3. 使用对应的 Prompt 模板描述任务
4. 审查 Codex 生成的代码
5. 请求修改或确认完成
6. 代码审查检查
```

### 9.2 不同阶段的 Prompt 选择

| 场景 | 推荐模板 |
|------|----------|
| 创建新页面 | [页面开发 Prompt](#2-页面开发-prompt) |
| 创建新组件 | [组件开发 Prompt](#3-组件开发-prompt) |
| 遇到 Bug | [Bug 修复 Prompt](#4-bug-修复-prompt) |
| 修改数据库 | [数据库变更 Prompt](#5-数据库变更-prompt) |
| 开发 AI 功能 | [AI 功能开发 Prompt](#6-ai-功能开发-prompt) |
| 设计状态架构 | [状态管理 Prompt](#7-状态管理-prompt) |
| 代码审查 | [代码审查清单](#8-代码审查清单) |

### 9.3 常见问题处理

| 问题 | 解决方法 |
|------|----------|
| Codex 生成代码不符合规范 | 重新强调规范约束，或手动修改 |
| Codex 使用 `any` 类型 | 明确要求"严格类型，禁止 any" |
| 组件不满足响应式 | 追加"移动端优先响应式设计"约束 |
| 缺少错误处理 | 追加"所有异步操作有 try-catch + 友好提示" |
| 代码质量不理想 | 使用代码审查清单要求 Codex 自审查 |

---

> 本文档将随项目迭代持续更新。  
> 建议将最常用的 Prompt 模板保存为 Codex 的 Custom Instructions 或 Snippets。
