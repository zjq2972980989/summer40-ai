# Summer40 AI — 组件库规范

> **文档版本：** v1.0
> **最后更新：** 2026-07-16
> **文档状态：** 定稿
> **密级：** 内部
> **基础框架：** React + TypeScript + shadcn/ui + Tailwind CSS

---

# 11_Components.md

## 1. 组件架构概览

### 1.1 原子设计方法论

Summer40 AI 组件库采用 **原子设计（Atomic Design）** 方法论，由 shadcn/ui 提供基础原子，逐层组合为分子、有机体：

```
┌────────────────────────────────────────────────┐
│                   页面 (Pages)                    │
│  ┌──────────────────────────────────────────┐  │
│  │           有机体 (Organisms)               │  │
│  │  ┌────────────────────────────────────┐  │  │
│  │  │        分子 (Molecules)             │  │  │
│  │  │  ┌──────────────────────────────┐  │  │  │
│  │  │  │       原子 (Atoms)            │  │  │  │
│  │  │  │  Button Input Badge Avatar   │  │  │  │
│  │  │  └──────────────────────────────┘  │  │  │
│  │  │  TaskCard TimerDisplay ChatBubble  │  │  │
│  │  └────────────────────────────────────┘  │  │
│  │  TaskList CalendarHeatmap ChatInterface   │  │
│  └──────────────────────────────────────────┘  │
│             首页 / 计划 / 健身 / 饮食           │
└────────────────────────────────────────────────┘
```

### 1.2 组件目录结构

```
src/components/
├── ui/                    # Atoms — shadcn/ui 基础组件
│   ├── button.tsx
│   ├── input.tsx
│   ├── badge.tsx
│   ├── avatar.tsx
│   ├── select.tsx
│   ├── switch.tsx
│   └── progress.tsx
├── atoms/                 # 自定义原子组件
│   ├── text.tsx
│   ├── icon.tsx
│   ├── progress-circle.tsx
│   └── skeleton.tsx
├── molecules/             # 分子组件
│   ├── task-card.tsx
│   ├── stat-card.tsx
│   ├── timer-display.tsx
│   ├── meal-card.tsx
│   ├── exercise-card.tsx
│   └── chat-bubble.tsx
└── organisms/             # 有机体组件
    ├── task-list.tsx
    ├── calendar-heatmap.tsx
    ├── focus-timer.tsx
    ├── chat-interface.tsx
    └── exercise-detail.tsx
```

### 1.3 组件编写规范

| 规范 | 要求 |
|------|------|
| 框架 | React 18+ + TypeScript |
| 样式 | Tailwind CSS (className) |
| 组件库基座 | shadcn/ui (Radix UI) |
| 状态管理 | Zustand stores |
| 动画 | tailwind-merge + clsx / framer-motion |
| 导出方式 | named export |
| Props 命名 | 遵循 HTML 语义 + 项目约定 |

---

## 2. Atoms（原子组件）

### 2.1 Button（按钮）

**名称 / 用途：**
`Button` — 触发操作的主要交互元素。覆盖 Primary / Secondary / Ghost / Danger / Text / Icon 六种变体。

**Props 接口：**

```typescript
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** 按钮变体 */
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger' | 'text' | 'icon'
  /** 按钮尺寸 */
  size?: 'sm' | 'md' | 'lg' | 'xl'
  /** 是否加载中（显示 spinner，禁用点击） */
  loading?: boolean
  /** 是否禁用 */
  disabled?: boolean
  /** 是否全宽 */
  fullWidth?: boolean
  /** 左侧图标（Lucide icon component） */
  leftIcon?: React.ReactNode
  /** 右侧图标 */
  rightIcon?: React.ReactNode
  /** 自定义类名 */
  className?: string
  /** 子元素 */
  children?: React.ReactNode
}
```

**组件状态：**

| 状态 | 视觉效果 |
|------|---------|
| Default | 标准背景 + 文字色 |
| Hover | 背景加深 1 级 + 微阴影 |
| Focus | outline ring，`--primary-500` 2px |
| Active/Press | scale(0.97) 200ms |
| Disabled | opacity-50 + cursor-not-allowed |
| Loading | 按钮内部显示 16px spinner，文字隐藏（宽度不变） |

**使用示例：**

```tsx
// 主要按钮
<Button variant="primary" size="md" onClick={handleSave}>
  保存计划
</Button>

// 次要按钮 + 图标
<Button variant="secondary" leftIcon={<ArrowLeft size={16} />}>
  返回
</Button>

// 全宽加载按钮
<Button variant="primary" fullWidth loading>
  提交中
</Button>

// 危险操作
<Button variant="danger" size="sm">
  删除
</Button>

// 图标按钮
<Button variant="icon" size="md" aria-label="设置">
  <Settings size={20} />
</Button>
```

### 2.2 Text（文字）

**名称 / 用途：**
`Text` — 统一的文字排版组件，封装所有字号层级和颜色令牌。

**Props 接口：**

```typescript
interface TextProps {
  /** 文字层级 */
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'body' | 'body-small' | 'caption' | 'small' | 'tiny'
  /** HTML 标签（默认与 as 一致，可覆盖） */
  tag?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span' | 'div' | 'label'
  /** 文字颜色令牌 */
  color?: 'primary' | 'secondary' | 'tertiary' | 'inverse' | 'link' 
         | 'success' | 'warning' | 'error' | 'brand'
  /** 文字对齐 */
  align?: 'left' | 'center' | 'right'
  /** 是否加粗（覆盖层级默认字重） */
  bold?: boolean
  /** 是否截断（单行省略） */
  truncate?: boolean
  /** 行数限制（多行省略） */
  lineClamp?: number
  /** 自定义类名 */
  className?: string
  /** 子元素 */
  children: React.ReactNode
}
```

**使用示例：**

```tsx
<Text as="h1">今日计划</Text>
<Text as="body" color="secondary" align="center">
  今天完成了 4 项任务，继续保持！
</Text>
<Text as="small" color="tertiary">
  最后更新：2 分钟前
</Text>
<Text as="body" bold truncate>
  这是一段很长的一行文字，会在单行结束时截断显示省略号...
</Text>
```

### 2.3 Icon（图标）

**名称 / 用途：**
`Icon` — 对 Lucide Icons 的封装，统一管理图标尺寸、颜色、权重。

**Props 接口：**

```typescript
interface IconProps {
  /** Lucide 图标组件 */
  name: React.ComponentType<LucideProps>
  /** 图标尺寸 */
  size?: 16 | 18 | 20 | 24 | 32 | 40 | 64
  /** 颜色令牌（默认继承 currentColor） */
  color?: 'brand' | 'success' | 'warning' | 'error' | 'primary' | 'secondary' | 'tertiary'
  /** 自定义颜色（覆盖 color 令牌） */
  customColor?: string
  /** strokeWidth */
  strokeWidth?: 1 | 1.5 | 2
  /** 是否动画旋转（用于 loading） */
  spin?: boolean
  className?: string
}
```

**使用示例：**

```tsx
<Icon name={CheckCircle} size={24} color="success" />
<Icon name={Loader} size={20} spin />
<Icon name={Target} size={32} color="brand" />
```

### 2.4 Badge（徽章）

**名称 / 用途：**
`Badge` — 标签/状态标识，用于分类、进度标签、计数。

**Props 接口：**

```typescript
interface BadgeProps {
  /** 徽章类型 */
  variant?: 'primary' | 'success' | 'warning' | 'error' | 'neutral'
  /** 尺寸 */
  size?: 'sm' | 'md' | 'lg'
  /** 是否为圆点模式（无文字，仅红点） */
  dot?: boolean
  /** 是否显示为圆角 pill（完全圆角） */
  pill?: boolean
  /** 左侧图标 */
  leftIcon?: React.ReactNode
  className?: string
  children?: React.ReactNode
}
```

**组件状态：**

| 状态 | 说明 |
|------|------|
| Default | 按 variant 显示颜色 |
| Dot 模式 | 8px 纯圆点，用于新消息/未读通知 |
| 带图标 | 左侧 12px 图标 + 右侧文字 |
| pill 模式 | 完全圆角（16px 高度时 radius=8px） |

**使用示例：**

```tsx
<Badge variant="primary">教资</Badge>
<Badge variant="success" size="sm">已完成</Badge>
<Badge variant="warning" leftIcon={<AlertCircle size={12} />}>
  待复习
</Badge>
<Badge variant="error" dot />
<Badge variant="neutral" pill>Python</Badge>
```

### 2.5 ProgressCircle（圆形进度环）

**名称 / 用途：**
`ProgressCircle` — 圆形进度指示器，用于展示完成率、每日进度。

**Props 接口：**

```typescript
interface ProgressCircleProps {
  /** 进度值 (0–100) */
  value: number
  /** 环尺寸 */
  size?: 'sm' | 'md' | 'lg'
  /** 环厚度（px） */
  strokeWidth?: number
  /** 进度环颜色 */
  color?: 'primary' | 'secondary' | 'success'
  /** 是否在中心显示百分比文字 */
  showLabel?: boolean
  /** 自定义中心内容（覆盖百分比） */
  centerContent?: React.ReactNode
  /** 动画时长（ms，0 为无动画） */
  animationDuration?: number
  className?: string
}
```

**尺寸映射：**

| 尺寸 | 直径 | 默认厚度 | 中心字号 |
|------|------|---------|---------|
| sm | 48px | 5px | 14px |
| md | 64px | 6px | 16px |
| lg | 80px | 7px | 18px |

**使用示例：**

```tsx
// 基础进度
<ProgressCircle value={75} size="md" color="primary" />

// 健身完成度，中心显示 emoji
<ProgressCircle value={60} size="lg" color="secondary" 
  centerContent={<span>💪</span>} />

// 桌面端仪表盘
<ProgressCircle value={42} size="sm" showLabel={false} />
```

### 2.6 Avatar（头像）

**名称 / 用途：**
`Avatar` — 用户头像，支持图片 / 首字母 / 图标 fallback。

**Props 接口：**

```typescript
interface AvatarProps {
  /** 图片 URL */
  src?: string | null
  /** 头像替代文字（首字母 fallback） */
  alt?: string
  /** 头像尺寸 */
  size?: 'sm' | 'md' | 'lg' | 'xl'
  /** 自定义 fallback 图标 */
  fallback?: React.ReactNode
  /** 在线状态指示器 */
  status?: 'online' | 'offline' | 'away'
  /** 是否可点击 */
  clickable?: boolean
  className?: string
}
```

**尺寸映射：**

| 尺寸 | 宽度/高度 |
|------|----------|
| sm | 28px |
| md | 36px |
| lg | 44px |
| xl | 56px |

**使用示例：**

```tsx
// 图片头像
<Avatar src="/avatar.jpg" alt="佳琪" size="md" />

// 首字母 fallback
<Avatar alt="Z" size="lg" />

// 带在线状态
<Avatar src={user.avatar} alt={user.name} size="sm" status="online" />
```

### 2.7 Input（输入框）

**名称 / 用途：**
`Input` — 文字输入控件，基于 shadcn/ui Input 扩展。

**Props 接口：**

```typescript
interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  /** 尺寸 */
  size?: 'sm' | 'md' | 'lg'
  /** 标签文字 */
  label?: string
  /** 错误信息 */
  error?: string
  /** 帮助文字 */
  hint?: string
  /** 左侧图标 */
  leftIcon?: React.ReactNode
  /** 右侧图标/操作 */
  rightIcon?: React.ReactNode
  /** 是否全宽 */
  fullWidth?: boolean
  className?: string
}
```

**使用示例：**

```tsx
// 基础输入
<Input placeholder="输入目标名称" />

// 带标签和错误
<Input
  label="今日体重"
  error="请输入有效数字"
  placeholder="kg"
  size="md"
/>

// 搜索框
<Input
  leftIcon={<Search size={16} />}
  placeholder="搜索动作..."
  rightIcon={value ? <X size={16} onClick={clear} /> : undefined}
/>
```

### 2.8 Select（选择器）

**名称 / 用途：**
`Select` — 下拉选择控件，基于 shadcn/ui Select (Radix)。

**Props 接口：**

```typescript
interface SelectOption {
  value: string
  label: string
  disabled?: boolean
}

interface SelectProps {
  /** 选项列表 */
  options: SelectOption[]
  /** 当前选中值 */
  value: string
  /** 值变化回调 */
  onChange: (value: string) => void
  /** 占位文字 */
  placeholder?: string
  /** 标签 */
  label?: string
  /** 错误信息 */
  error?: string
  /** 尺寸 */
  size?: 'sm' | 'md' | 'lg'
  /** 是否禁用 */
  disabled?: boolean
  className?: string
}
```

**使用示例：**

```tsx
<Select
  label="选择科目"
  options={[
    { value: 'jiaoshi', label: '教师资格证' },
    { value: 'office', label: 'Office 技能' },
    { value: 'python', label: 'Python 编程' },
  ]}
  value={selectedSubject}
  onChange={setSelectedSubject}
  placeholder="请选择科目"
/>
```

### 2.9 Switch（开关）

**名称 / 用途：**
`Switch` — 二元切换开关，基于 shadcn/ui Switch (Radix)。

**Props 接口：**

```typescript
interface SwitchProps {
  /** 是否选中 */
  checked: boolean
  /** 切换回调 */
  onCheckedChange: (checked: boolean) => void
  /** 标签文字（左侧） */
  label?: string
  /** 描述文字 */
  description?: string
  /** 是否禁用 */
  disabled?: boolean
  /** 尺寸 */
  size?: 'sm' | 'md'
  className?: string
}
```

**使用示例：**

```tsx
<Switch
  checked={notificationsEnabled}
  onCheckedChange={setNotificationsEnabled}
  label="开启推送通知"
  description="每日计划完成后推送提醒"
/>

<Switch
  checked={darkMode}
  onCheckedChange={setDarkMode}
  label="深色模式"
  size="sm"
/>
```

---

## 3. Molecules（分子组件）

### 3.1 TaskCard（任务卡片）

**名称 / 用途：**
`TaskCard` — 单条计划/任务的展示卡片，用于计划列表中的每一项。

**Props 接口：**

```typescript
interface TaskCardProps {
  /** 任务唯一标识 */
  id: string
  /** 任务标题 */
  title: string
  /** 任务描述 */
  description?: string
  /** 所属科目/类别 */
  category: TaskCategory  // 'jiaoshi' | 'office' | 'python' | 'fitness' | 'diet' | 'general'
  /** 预计时长（分钟） */
  estimatedMinutes: number
  /** 实际完成时长（分钟） */
  actualMinutes?: number
  /** 完成状态 */
  status: 'pending' | 'in_progress' | 'completed' | 'skipped'
  /** 优先级 */
  priority?: 'high' | 'medium' | 'low'
  /** 截止时间 */
  dueTime?: string  // '09:00' 格式
  /** 点击事件 */
  onClick?: (id: string) => void
  /** 完成切换 */
  onToggleComplete?: (id: string, completed: boolean) => void
  className?: string
}
```

**组件状态：**

| 状态 | 视觉表现 |
|------|---------|
| pending | 左侧 outline 圆环 + 灰色文字 + 卡片默认阴影 |
| in_progress | 左侧填充圆环 + 主色文字 + 左侧蓝色边框指示条 |
| completed | 左侧勾选图标 + 绿色文字 + 文字横线删除效果 + 卡片低不透明度 |
| skipped | 左侧 X 图标 + 灰色文字 + 卡片低不透明度 + 横线删除 |
| drag (拖拽) | shadow-lg + scale(1.02) + rotate(-1deg) |

**使用示例：**

```tsx
<TaskCard
  id="task-001"
  title="完成教育知识与能力第三章"
  description="重点复习德育原则与教学方法"
  category="jiaoshi"
  estimatedMinutes={90}
  status="pending"
  priority="high"
  dueTime="09:00"
  onClick={(id) => navigateToTask(id)}
  onToggleComplete={(id, done) => toggleTask(id, done)}
/>

// 已完成状态
<TaskCard
  id="task-002"
  title="Keep 臀腿训练 D16"
  category="fitness"
  estimatedMinutes={45}
  actualMinutes={42}
  status="completed"
/>
```

### 3.2 StatCard（统计卡片）

**名称 / 用途：**
`StatCard` — 数据概览卡片，用于仪表盘展示各类指标。

**Props 接口：**

```typescript
interface StatCardProps {
  /** 数据标题 */
  title: string
  /** 主要数值（可附带单位） */
  value: string | number
  /** 数值单位 */
  unit?: string
  /** 图标（Lucide 组件） */
  icon?: React.ReactNode
  /** 趋势变化 */
  trend?: {
    direction: 'up' | 'down' | 'neutral'
    percentage: number
    label?: string
  }
  /** 变化值 vs 昨日/上周 */
  change?: string
  /** 进度条值 (0–100) */
  progress?: number
  /** 卡片颜色变体 */
  variant?: 'default' | 'primary' | 'success' | 'warning'
  /** 点击事件 */
  onClick?: () => void
  className?: string
}
```

**使用示例：**

```tsx
<StatCard
  title="今日专注"
  value={185}
  unit="分钟"
  icon={<Clock size={20} />}
  trend={{ direction: 'up', percentage: 12, label: 'vs 昨日' }}
  progress={72}
  variant="primary"
/>

<StatCard
  title="计划完成率"
  value="85%"
  icon={<Target size={20} />}
  variant="success"
/>

<StatCard
  title="连续打卡"
  value={16}
  unit="天"
  icon={<Flame size={20} />}
  variant="warning"
/>
```

### 3.3 TimerDisplay（计时器显示）

**名称 / 用途：**
`TimerDisplay` — 专注计时器的核心显示组件，含时间数字 + 圆环 + 状态控制。

**Props 接口：**

```typescript
interface TimerDisplayProps {
  /** 剩余时间（秒） */
  remainingSeconds: number
  /** 总时长（秒） */
  totalSeconds: number
  /** 计时器状态 */
  status: 'idle' | 'running' | 'paused' | 'completed'
  /** 当前时段类型 */
  sessionType: 'focus' | 'short_break' | 'long_break'
  /** 自定义类名 */
  className?: string
}

interface TimerControlsProps {
  onStart: () => void
  onPause: () => void
  onResume: () => void
  onStop: () => void
  onSkip: () => void
  isRunning: boolean
  isPaused: boolean
}

interface SessionSummaryProps {
  /** 本次专注时长（秒） */
  focusSeconds: number
  /** 完成任务数 */
  completedTasks: number
  /** 本次感受 */
  mood?: 'great' | 'good' | 'neutral' | 'bad'
  /** 备注 */
  note?: string
  onSave: (data: SessionSummaryData) => void
  onDiscard: () => void
}
```

**使用示例：**

```tsx
// 计时器核心显示
<TimerDisplay
  remainingSeconds={1500}
  totalSeconds={1500}
  status="idle"
  sessionType="focus"
/>

// 控制按钮组
<TimerControls
  onStart={startSession}
  onPause={pauseSession}
  onResume={resumeSession}
  onStop={stopSession}
  onSkip={skipSession}
  isRunning={status === 'running'}
  isPaused={status === 'paused'}
/>

// 专注结束总结
<SessionSummary
  focusSeconds={1500}
  completedTasks={2}
  mood="good"
  onSave={saveSession}
  onDiscard={discardSession}
/>
```

### 3.4 MealCard（饮食卡片）

**名称 / 用途：**
`MealCard` — 单餐饮食记录卡片，展示餐食信息和营养数据。

**Props 接口：**

```typescript
interface MealCardProps {
  /** 餐次 */
  mealType: 'breakfast' | 'lunch' | 'dinner' | 'snack'
  /** 食物名称 */
  foodName: string
  /** 食物描述 */
  description?: string
  /** 卡路里（kcal） */
  calories: number
  /** 蛋白质（g） */
  protein?: number
  /** 碳水（g） */
  carbs?: number
  /** 脂肪（g） */
  fat?: number
  /** 图片 URL */
  imageUrl?: string
  /** 记录时间 */
  time?: string
  /** 是否已记录 */
  logged: boolean
  /** 点击编辑 */
  onEdit?: () => void
  className?: string
}
```

**使用示例：**

```tsx
<MealCard
  mealType="breakfast"
  foodName="全麦三明治 + 牛奶"
  description="全麦面包2片 + 鸡胸肉 + 生菜 + 低脂牛奶"
  calories={380}
  protein={28}
  carbs={42}
  fat={8}
  time="08:30"
  logged
  onEdit={() => openMealEditor('breakfast')}
/>
```

### 3.5 ExerciseCard（健身动作卡片）

**名称 / 用途：**
`ExerciseCard` — 单个健身动作的展示卡片，含动图/图片 + 组数 + 次数。

**Props 接口：**

```typescript
interface SetData {
  /** 第几组 */
  setNumber: number
  /** 次数/时长 */
  reps?: number
  /** 重量（kg） */
  weight?: number
  /** 时长（秒，用于平板支撑等） */
  duration?: number
  /** 是否完成 */
  completed: boolean
}

interface ExerciseCardProps {
  /** 动作 ID */
  id: string
  /** 动作名称 */
  name: string
  /** 目标肌群 */
  targetMuscles: string[]
  /** 动作图片/动图 URL */
  imageUrl?: string
  /** 动作说明 */
  instructions?: string
  /** 建议组数 */
  suggestedSets: number
  /** 建议次数 */
  suggestedReps: number
  /** 组数据 */
  sets: SetData[]
  /** 组变化回调 */
  onSetChange: (exerciseId: string, sets: SetData[]) => void
  /** 是否展开详情 */
  expanded?: boolean
  className?: string
}
```

**使用示例：**

```tsx
<ExerciseCard
  id="ex-001"
  name="深蹲"
  targetMuscles={['股四头肌', '臀大肌', '核心']}
  imageUrl="/exercises/squat.gif"
  instructions="双脚与肩同宽，下蹲至大腿平行地面"
  suggestedSets={4}
  suggestedReps={12}
  sets={[
    { setNumber: 1, reps: 12, weight: 20, completed: true },
    { setNumber: 2, reps: 10, weight: 25, completed: true },
    { setNumber: 3, reps: 8, weight: 25, completed: false },
  ]}
  onSetChange={handleSetUpdate}
/>
```

### 3.6 ChatBubble（聊天气泡）

**名称 / 用途：**
`ChatBubble` — AI 对话中的单条消息气泡，区分用户/AI/系统消息。

**Props 接口：**

```typescript
interface ChatBubbleProps {
  /** 消息 ID */
  id: string
  /** 发送者角色 */
  role: 'user' | 'assistant' | 'system'
  /** 消息内容 */
  content: string
  /** 发送时间 */
  timestamp: string | Date
  /** 消息状态（仅 assistant） */
  status?: 'sending' | 'streaming' | 'complete' | 'error'
  /** 附件/推荐操作 */
  actions?: ChatAction[]
  /** 是否显示头像 */
  showAvatar?: boolean
  /** 消息被复制时 */
  onCopy?: (id: string) => void
  className?: string
}

interface ChatAction {
  label: string
  onClick: () => void
  variant?: 'primary' | 'secondary'
}
```

**使用示例：**

```tsx
// 用户消息
<ChatBubble
  id="msg-1"
  role="user"
  content="今天应该优先复习教资还是学 Python？"
  timestamp="2026-07-16T09:30:00"
/>

// AI 回复（带建议操作）
<ChatBubble
  id="msg-2"
  role="assistant"
  content="根据你的进度，建议今天优先复习教资科二。"
  timestamp="2026-07-16T09:30:05"
  status="complete"
  showAvatar
  actions={[
    { label: '加入计划', onClick: () => addToPlan(), variant: 'primary' },
    { label: '查看详情', onClick: () => showDetail() },
  ]}
/>

// 流式输出中
<ChatBubble
  id="msg-3"
  role="assistant"
  content="让我看看你今天的完成情况..."
  status="streaming"
  showAvatar
/>
```

---

## 4. Organisms（有机体组件）

### 4.1 TaskList（任务列表）

**名称 / 用途：**
`TaskList` — 完整任务列表有机体，含分组头、拖拽排序、批量操作、空状态。

**Props 接口：**

```typescript
interface TaskGroup {
  /** 分组标识 */
  id: string
  /** 分组标题（如"上午"、"下午"、"晚上"） */
  title: string
  /** 该组任务 */
  tasks: TaskItem[]
  /** 分组统计（可选） */
  stats?: {
    total: number
    completed: number
    estimatedMinutes: number
  }
}

interface TaskItem {
  id: string
  title: string
  description?: string
  category: TaskCategory
  estimatedMinutes: number
  actualMinutes?: number
  status: 'pending' | 'in_progress' | 'completed' | 'skipped'
  priority?: 'high' | 'medium' | 'low'
  dueTime?: string
}

interface TaskListProps {
  /** 分组数据 */
  groups: TaskGroup[]
  /** 当前日期 */
  date: string
  /** 是否处于编辑/拖拽模式 */
  editable?: boolean
  /** 任务点击 */
  onTaskClick: (taskId: string) => void
  /** 完成状态切换 */
  onTaskToggle: (taskId: string, completed: boolean) => void
  /** 拖拽排序完成 */
  onReorder?: (groupId: string, taskIds: string[]) => void
  /** 批量操作 */
  onBatchAction?: (action: 'complete' | 'delete' | 'reschedule', taskIds: string[]) => void
  /** 添加任务 */
  onAddTask?: (groupId: string) => void
  /** 从AI建议添加 */
  onAddSuggestion?: (task: Omit<TaskItem, 'id' | 'status'>) => void
  className?: string
}
```

**组件内部状态：**

| 状态 | 行为 |
|------|------|
| Normal | 展示所有任务，可点击切换 |
| Empty | 显示空状态插画 + "AI 正在为你规划" |
| Editing | 显示删除按钮，可拖拽排序 |
| Batch | 复选框模式，底部浮现操作栏 |
| Loading | skeleton 列表 |

**使用示例：**

```tsx
<TaskList
  groups={[
    {
      id: 'morning',
      title: '🌅 上午',
      tasks: morningTasks,
      stats: { total: 3, completed: 2, estimatedMinutes: 180 },
    },
    {
      id: 'afternoon',
      title: '☀️ 下午',
      tasks: afternoonTasks,
    },
    {
      id: 'evening',
      title: '🌙 晚上',
      tasks: eveningTasks,
    },
  ]}
  date="2026-07-16"
  editable={isEditing}
  onTaskClick={openTaskDetail}
  onTaskToggle={toggleTaskComplete}
  onReorder={handleReorder}
  onAddTask={(gid) => openAddTaskDialog(gid)}
/>
```

### 4.2 CalendarHeatmap（日历热力图）

**名称 / 用途：**
`CalendarHeatmap` — 日历格子热力图，展示连续打卡/完成率，类似 GitHub Contribution Graph。

**Props 接口：**

```typescript
interface DayData {
  date: string          // 'YYYY-MM-DD'
  count: number         // 完成数量
  level: 0 | 1 | 2 | 3 | 4  // 密度等级
  label?: string
}

interface CalendarHeatmapProps {
  /** 一年或自定义范围的数据 */
  data: DayData[]
  /** 起始日期 */
  startDate: string
  /** 结束日期 */
  endDate: string
  /** 颜色模式 */
  colorScheme?: 'blue' | 'green' | 'orange' | 'purple'
  /** 是否显示月份标签 */
  showMonthLabels?: boolean
  /** 是否显示星期标签 */
  showWeekLabels?: boolean
  /** 选中日期 */
  selectedDate?: string
  /** 日期点击 */
  onDateClick?: (date: string) => void
  /** 空白格提示文字 */
  emptyText?: string
  /** 自定义 tooltip 内容 */
  tooltipRenderer?: (day: DayData) => string
  className?: string
}
```

**颜色等级映射（blue 模式）：**

| Level | 浅色 | 深色 | 含义 |
|-------|------|------|------|
| 0 | #F1F5F9 | #1E293B | 无记录 |
| 1 | #DBEAFE | #1E3A5F | 1–2 项完成 |
| 2 | #93C5FD | #1E4D8C | 3–4 项完成 |
| 3 | #4F8EF7 | #2563EB | 5–6 项完成 |
| 4 | #1D4ED8 | #3B82F6 | 全部完成 |

**使用示例：**

```tsx
<CalendarHeatmap
  data={heatmapData}
  startDate="2026-07-01"
  endDate="2026-08-31"
  colorScheme="green"
  selectedDate="2026-07-16"
  onDateClick={(date) => loadDailyPlan(date)}
  tooltipRenderer={(day) => `${day.date}: 完成 ${day.count} 项任务`}
/>
```

### 4.3 FocusTimer（专注计时器）

**名称 / 用途：**
`FocusTimer` — 完整番茄钟/专注计时有机体，时间显示 + 控制 + 进度 + 设置。

**Props 接口：**

```typescript
interface FocusTimerProps {
  /** 默认专注时长（分钟） */
  defaultFocusMinutes?: number
  /** 默认短休息（分钟） */
  defaultShortBreakMinutes?: number
  /** 默认长休息（分钟） */
  defaultLongBreakMinutes?: number
  /** 长休息间隔（几个番茄后） */
  longBreakInterval?: number
  /** 每日目标番茄数 */
  dailyTarget?: number
  /** 当前完成番茄数 */
  completedPomodoros?: number
  /** 计时状态变化回调 */
  onStateChange?: (state: TimerState) => void
  /** 番茄完成回调 */
  onPomodoroComplete?: (session: SessionData) => void
  /** 设置保存回调 */
  onSettingsSave?: (settings: TimerSettings) => void
  className?: string
}
```

**组件内部状态：**

| 状态 | 显示内容 | 交互 |
|------|---------|------|
| idle | 大号时间数字 + "开始专注" 按钮 | 可调整时长 |
| running | 倒计时 + 进度环渐变 | 可暂停/停止 |
| paused | 暂停状态 + 继续按钮 | 可继续/停止 |
| break | 休息倒计时 + "休息中" | 可跳过 |
| completed | 完成动画 + 总结 | 保存/丢弃 |

**使用示例：**

```tsx
<FocusTimer
  defaultFocusMinutes={25}
  defaultShortBreakMinutes={5}
  defaultLongBreakMinutes={15}
  longBreakInterval={4}
  dailyTarget={8}
  completedPomodoros={3}
  onPomodoroComplete={(session) => {
    saveSession(session)
    updateDailyStats()
  }}
/>
```

### 4.4 ChatInterface（AI 对话界面）

**名称 / 用途：**
`ChatInterface` — 与 AI 助手的完整对话界面，消息列表 + 输入 + 建议。

**Props 接口：**

```typescript
interface Message {
  id: string
  role: 'user' | 'assistant' | 'system'
  content: string
  timestamp: string | Date
  status?: 'sending' | 'streaming' | 'complete' | 'error'
  actions?: ChatAction[]
}

interface Suggestion {
  id: string
  text: string
  icon?: React.ReactNode
}

interface ChatInterfaceProps {
  /** 消息历史 */
  messages: Message[]
  /** 当前输入值 */
  inputValue: string
  /** 输入变化回调 */
  onInputChange: (value: string) => void
  /** 发送消息 */
  onSend: (message: string) => void
  /** 快捷建议列表 */
  suggestions?: Suggestion[]
  /** 建议点击 */
  onSuggestionClick?: (suggestion: Suggestion) => void
  /** 是否加载中 */
  isLoading?: boolean
  /** 输入框占位文字 */
  placeholder?: string
  /** 最大消息数（用于虚拟列表） */
  maxMessages?: number
  /** AI 头像 URL */
  assistantAvatar?: string
  className?: string
}
```

**组件内部布局：**

```
┌──────────────────────────────┐
│  ← AI 助手 (标题栏)     [⋮]  │
├──────────────────────────────┤
│                              │
│  消息列表 (scrollable)        │
│  ┌────────────────────────┐  │
│  │ 💬 AI 消息             │  │
│  └────────────────────────┘  │
│  ┌────────────────────────┐  │
│  │     🙋 用户消息         │  │
│  └────────────────────────┘  │
│  ┌────────────────────────┐  │
│  │ 💬 AI 流式输出中...     │  │
│  └────────────────────────┘  │
│                              │
│  ┌──┐ ┌──┐ ┌──┐             │
│  │S1│ │S2│ │S3│  (建议栏)    │
│  └──┘ └──┘ └──┘             │
├──────────────────────────────┤
│  📎  💬 [输入框......]  ➤   │
└──────────────────────────────┘
```

**使用示例：**

```tsx
<ChatInterface
  messages={chatMessages}
  inputValue={inputText}
  onInputChange={setInputText}
  onSend={handleSendMessage}
  suggestions={[
    { id: 's1', text: '帮我规划明天的计划', icon: <Calendar size={16} /> },
    { id: 's2', text: '今天训练什么？', icon: <Dumbbell size={16} /> },
    { id: 's3', text: '我今天的进度如何？', icon: <TrendingUp size={16} /> },
  ]}
  onSuggestionClick={handleSuggestion}
  isLoading={isAiThinking}
  placeholder="问 AI 任何问题..."
  maxMessages={50}
/>
```

### 4.5 ExerciseDetail（健身详情页）

**名称 / 用途：**
`ExerciseDetail` — 健身动作完整详情有机体，含示范图/动图 + 组记录 + 历史数据。

**Props 接口：**

```typescript
interface ExerciseDetailProps {
  /** 动作 ID */
  exerciseId: string
  /** 动作名称 */
  name: string
  /** 目标肌群 */
  targetMuscles: string[]
  /** 动作图片/动图 URL 列表 */
  images: string[]
  /** 动作说明 */
  instructions: string
  /** 注意事项 */
  tips?: string[]
  /** 当前组数据 */
  currentSets: SetData[]
  /** 组变化回调 */
  onSetChange: (sets: SetData[]) => void
  /** 历史记录 */
  history?: ExerciseHistory[]
  /** 是否在训练中 */
  isActive?: boolean
  /** 完成动作 */
  onComplete: () => void
  /** 关闭 */
  onClose: () => void
  className?: string
}

interface ExerciseHistory {
  date: string
  sets: SetData[]
  note?: string
}

interface SetData {
  setNumber: number
  reps?: number
  weight?: number
  duration?: number
  completed: boolean
}
```

**组件内部结构：**

```
┌──────────────────────────────┐
│  ← 返回   深蹲        [⋮]    │
├──────────────────────────────┤
│  ┌────────────────────────┐  │
│  │   📹 动作示范动图       │  │
│  │  (autoplay loop muted) │  │
│  └────────────────────────┘  │
│                              │
│  目标肌群                     │
│  [股四头肌] [臀大肌] [核心]   │
│                              │
│  📝 动作说明                  │
│  双脚与肩同宽，下蹲至大腿      │
│  平行地面，保持背部挺直...     │
│                              │
│  ⚠️ 注意事项                 │
│  • 膝盖不要超过脚尖           │
│  • 下蹲时吸气，起身时呼气     │
│                              │
│  训练记录                     │
│  ┌────────────────────────┐  │
│  │ #1  12次 × 20kg   ✅   │  │
│  │ #2  10次 × 25kg   ✅   │  │
│  │ #3  8次  × 25kg   ☐   │  │  ← 当前
│  │ #4  12次 × 20kg   ☐   │  │
│  └────────────────────────┘  │
│                              │
│  历史记录 (折叠)              │
│  ┌────────────────────────┐  │
│  │ 07/14  4×12×20kg       │  │
│  │ 07/12  4×10×18kg       │  │
│  └────────────────────────┘  │
│                              │
│  [     完成训练 ✅      ]    │
└──────────────────────────────┘
```

**使用示例：**

```tsx
<ExerciseDetail
  exerciseId="ex-001"
  name="深蹲"
  targetMuscles={['股四头肌', '臀大肌', '核心']}
  images={['/exercises/squat.gif', '/exercises/squat-side.gif']}
  instructions="双脚与肩同宽，下蹲至大腿平行地面..."
  tips={[
    '膝盖不要超过脚尖',
    '下蹲时吸气，起身时呼气',
    '保持核心收紧',
  ]}
  currentSets={currentSets}
  onSetChange={handleSetUpdate}
  history={exerciseHistory}
  isActive={true}
  onComplete={finishExercise}
  onClose={() => navigateBack()}
/>
```

---

## 5. 组件组合示例

### 5.1 今日计划页面组合

```tsx
export default function DailyPlanPage() {
  return (
    <div className="space-4">
      {/* 顶部标题 */}
      <Text as="h1">📋 今日计划</Text>
      
      {/* 统计卡片行 */}
      <div className="flex gap-3">
        <StatCard title="已完成" value="4/8" icon={<CheckCircle />} variant="success" />
        <StatCard title="专注时长" value={185} unit="分钟" icon={<Clock />} />
        <StatCard title="打卡天数" value={16} unit="天" icon={<Flame />} variant="warning" />
      </div>
      
      {/* 圆形进度 */}
      <ProgressCircle value={50} size="lg" color="primary" />
      
      {/* 任务列表 */}
      <TaskList
        groups={planGroups}
        onTaskClick={openDetail}
        onTaskToggle={toggleTask}
      />
    </div>
  )
}
```

### 5.2 健身训练页面组合

```tsx
export default function WorkoutPage() {
  return (
    <div>
      <Text as="h1">💪 今日训练</Text>
      
      <ExerciseCard
        name="深蹲"
        sets={squatSets}
        onSetChange={updateSquatSets}
      />
      
      <ExerciseCard
        name="臀桥"
        sets={gluteSets}
        onSetChange={updateGluteSets}
      />
      
      {/* 全屏查看详情 */}
      <ExerciseDetail
        exerciseId="ex-001"
        name="深蹲"
        // ...
      />
    </div>
  )
}
```

### 5.3 AI 对话 + 专注组合

```tsx
export default function FocusPage() {
  return (
    <div>
      <FocusTimer
        onPomodoroComplete={handleComplete}
      />
      
      <ChatInterface
        messages={messages}
        onSend={handleSend}
      />
    </div>
  )
}
```

---

## 6. 组件测试清单

| # | 组件 | 单元测试 | 快照测试 | 交互测试 | 无障碍 |
|---|------|---------|---------|---------|-------|
| 1 | Button | ✅ | ✅ | ✅ | ✅ |
| 2 | Text | ✅ | ✅ | — | ✅ |
| 3 | Icon | ✅ | ✅ | — | ✅ |
| 4 | Badge | ✅ | ✅ | — | ✅ |
| 5 | ProgressCircle | ✅ | ✅ | — | ✅ |
| 6 | Avatar | ✅ | ✅ | — | ✅ |
| 7 | Input | ✅ | ✅ | ✅ | ✅ |
| 8 | Select | ✅ | ✅ | ✅ | ✅ |
| 9 | Switch | ✅ | ✅ | ✅ | ✅ |
| 10 | TaskCard | ✅ | ✅ | ✅ | ✅ |
| 11 | StatCard | ✅ | ✅ | — | ✅ |
| 12 | TimerDisplay | ✅ | ✅ | ✅ | ✅ |
| 13 | MealCard | ✅ | ✅ | ✅ | ✅ |
| 14 | ExerciseCard | ✅ | ✅ | ✅ | ✅ |
| 15 | ChatBubble | ✅ | ✅ | ✅ | ✅ |
| 16 | TaskList | ✅ | ✅ | ✅ | ✅ |
| 17 | CalendarHeatmap | ✅ | ✅ | ✅ | ✅ |
| 18 | FocusTimer | ✅ | ✅ | ✅ | ✅ |
| 19 | ChatInterface | ✅ | ✅ | ✅ | ✅ |
| 20 | ExerciseDetail | ✅ | ✅ | ✅ | ✅ |

---

## 7. 版本记录

| 版本 | 日期 | 修改内容 | 修改人 |
|------|------|---------|--------|
| v1.0 | 2026-07-16 | 初稿完成 | Codex |
