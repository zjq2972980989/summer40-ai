# Summer40 AI — UI 设计规范

> **文档版本：** v1.0
> **最后更新：** 2026-07-16
> **文档状态：** 定稿
> **密级：** 内部

---

# 05_UI_Guideline.md

## 1. 设计哲学

### 1.1 融合风格定义

Summer40 AI 的 UI 设计融合三种风格的精髓：

| 风格 | 借鉴要素 | 落地方式 |
|------|---------|---------|
| **Apple HIG** | 清晰层级、毛玻璃质感、精确排版、流畅动效 | 大标题导航、SF 风格排版、细腻过渡动画 |
| **Notion** | 干净留白、区块化布局、克制用色、可读性优先 | 卡片式内容区域、宽松行距、低饱和度辅助色 |
| **Keep** | 运动感活力、数据可视化、激励性视觉反馈 | 高对比进度环、动态打卡动效、完成态庆祝动画 |

### 1.2 设计原则

#### 原则一：干净留白
- 每个区块之间保持至少 16px 间距
- 内容区域内边距统一为 16px/20px（移动端/桌面端）
- 不滥用分割线，用间距代替分割
- 一屏之内不超过 3 种信息层级

#### 原则二：每页 ≤ 3 色
- 每页主色最多 1 个（蓝色系）
- 辅助色最多 1 个（绿色系）
- 中性色（黑/白/灰）不计入
- 强调色（成功/警告/错误）仅在必要时出现

#### 原则三：交互有反馈
- 所有可点击元素都有明确的 hover/press/disable 状态
- 操作后 300ms 内给出视觉反馈（颜色变化、微动效、Toast）
- 加载状态必须有骨架屏或加载指示器
- 切换开关、打勾等操作伴随微动效

#### 原则四：暗色支持
- 所有颜色令牌有对应的暗色模式值
- 暗色模式下降低明度对比，避免刺眼
- 毛玻璃效果在暗色下透明度适当降低
- 支持跟随系统 + 手动切换

---

## 2. 颜色系统

### 2.1 品牌色板

#### 主色（Primary Blue）

| 令牌 | 色值（浅色） | 色值（深色） | 用途 |
|------|-------------|-------------|------|
| `--primary-50` | #EFF6FF | #1E3A5F | 最浅背景 |
| `--primary-100` | #DBEAFE | #1E4D8C | 浅背景 / hover 状态 |
| `--primary-200` | #BFDBFE | #2563EB | 次要按钮背景 |
| `--primary-300` | #93C5FD | #3B82F6 | 进度条填充 |
| `--primary-400` | #60A5FA | #60A5FA | 图标色 |
| `--primary-500` | **#4F8EF7** | **#4F8EF7** | **主色（品牌色）** |
| `--primary-600` | #3B82F6 | #93C5FD | 按钮 hover |
| `--primary-700` | #2563EB | #BFDBFE | 按钮 press |
| `--primary-800` | #1D4ED8 | #DBEAFE | 深色背景文字 |
| `--primary-900` | #1E3A8A | #EFF6FF | 最深文字 |

#### 辅助色（Green - 活力绿）

| 令牌 | 色值（浅色） | 色值（深色） | 用途 |
|------|-------------|-------------|------|
| `--secondary-50` | #ECFDF5 | #1A3A32 | 最浅背景 |
| `--secondary-100` | #D1FAE5 | #1E4D3E | 浅背景 |
| `--secondary-400` | #34D399 | #34D399 | 图标色 |
| `--secondary-500` | **#5FD3B3** | **#5FD3B3** | **辅助品牌色** |
| `--secondary-600` | #10B981 | #6EE7B7 | hover 状态 |

### 2.2 中性色（Neutral）

| 令牌 | 色值（浅色） | 色值（深色） | 用途 |
|------|-------------|-------------|------|
| `--bg-primary` | **#F8FAFC** | **#0F172A** | 页面背景 |
| `--bg-secondary` | #F1F5F9 | #1E293B | 次级背景 |
| `--bg-tertiary` | #E2E8F0 | #334155 | 分割线区域背景 |
| `--card-bg` | **#FFFFFF** | **#1E293B** | 卡片背景 |
| `--card-bg-hover` | #F8FAFC | #263548 | 卡片 hover |
| `--card-border` | #E2E8F0 | #334155 | 卡片边框 |
| `--divider` | #E2E8F0 | #334155 | 分割线 |

### 2.3 文字色（Text）

| 令牌 | 色值（浅色） | 色值（深色） | 用途 |
|------|-------------|-------------|------|
| `--text-primary` | **#1E293B** | **#F1F5F9** | 主文字 |
| `--text-secondary` | **#64748B** | **#94A3B8** | 次文字 |
| `--text-tertiary` | #94A3B8 | #64748B | 占位 / 禁用文字 |
| `--text-inverse` | #FFFFFF | #0F172A | 反转色（按钮文字） |
| `--text-link` | #4F8EF7 | #60A5FA | 链接文字 |

### 2.4 语义色（Semantic）

| 令牌 | 色值（浅色） | 色值（深色） | 用途 |
|------|-------------|-------------|------|
| `--success` | **#22C55E** | **#22C55E** | 完成 / 成功状态 |
| `--success-bg` | #F0FDF4 | #1A3A2A | 成功状态背景 |
| `--warning` | **#F59E0B** | **#F59E0B** | 警告 / 提醒状态 |
| `--warning-bg` | #FFFBEB | #3A2E1A | 警告状态背景 |
| `--error` | **#EF4444** | **#EF4444** | 错误 / 失败状态 |
| `--error-bg` | #FEF2F2 | #3A1A1A | 错误状态背景 |
| `--info` | #3B82F6 | #60A5FA | 信息提示 |

### 2.5 毛玻璃（Glass）

```
--glass-bg:         rgba(255, 255, 255, 0.72)
--glass-bg-dark:    rgba(30,  41,  59,  0.72)
--glass-border:     rgba(255, 255, 255, 0.25)
--glass-border-dark: rgba(255, 255, 255, 0.08)
--glass-blur:       12px
```

### 2.6 深色模式完整色板

| 场景 | 浅色值 | 深色值 |
|------|--------|--------|
| 页面背景 | #F8FAFC | #0F172A |
| 卡片背景 | #FFFFFF | #1E293B |
| 导航栏背景 | 毛玻璃 rgba(255,255,255,0.72) | 毛玻璃 rgba(15,23,42,0.85) |
| 分割线 | #E2E8F0 | #334155 |
| 主文字 | #1E293B | #F1F5F9 |
| 次文字 | #64748B | #94A3B8 |
| 禁用文字 | #94A3B8 | #475569 |
| 输入框背景 | #FFFFFF | #263548 |
| 输入框边框 | #E2E8F0 | #475569 |
| 阴影 | rgba(0,0,0,0.08) | rgba(0,0,0,0.40) |
| 遮罩层 | rgba(0,0,0,0.40) | rgba(0,0,0,0.60) |
| Toast 背景 | #1E293B | #F8FAFC |
| Toast 文字 | #FFFFFF | #1E293B |

---

## 3. 字体系统

### 3.1 字体栈

```css
/* 字重映射 */
/* HarmonyOS Sans 字重对应 Light(300) / Regular(400) / Medium(500) / Semibold(600) / Bold(700) */

--font-primary: 'HarmonyOS Sans', 'PingFang SC', -apple-system, BlinkMacSystemFont,
                'Segoe UI', Roboto, 'Helvetica Neue', Arial, 'Noto Sans',
                sans-serif;
--font-mono: 'JetBrains Mono', 'Cascadia Code', 'Fira Code',
             'SF Mono', 'Menlo', Consolas, monospace;
```

> **优先级：** HarmonyOS Sans > PingFang SC > 系统无衬线字体
> **英文/数字：** 使用 SF Pro 风格的 fallback 保证数字对齐美观

### 3.2 字号层级

| 层级 | 字号 | 行高 | 字重 | 使用场景 |
|------|------|------|------|---------|
| **H1** | 28px | 36px (1.29) | Bold (700) | 页面大标题（仅首页） |
| **H2** | 22px | 30px (1.36) | Semibold (600) | 页面标题、弹窗标题 |
| **H3** | 18px | 26px (1.44) | Semibold (600) | 卡片标题、区块标题 |
| **H4** | 16px | 24px (1.50) | Medium (500) | 小组件标题 |
| **Body** | 16px | 26px (1.63) | Regular (400) | 正文内容 |
| **Body-Small** | 14px | 22px (1.57) | Regular (400) | 次要内容 |
| **Caption** | 14px | 20px (1.43) | Medium (500) | 标签文字、按钮文字 |
| **Small** | 12px | 18px (1.50) | Regular (400) | 辅助标注、时间戳 |
| **Tiny** | 11px | 16px (1.45) | Medium (500) | 徽章数字 |

### 3.3 响应式字号调整

| 断点 | H1 | H2 | H3 | Body |
|------|----|----|----|------|
| < 375px (小屏手机) | 24px | 20px | 17px | 15px |
| 375~768px (手机) | 28px | 22px | 18px | 16px |
| 768~1024px (平板) | 32px | 24px | 20px | 16px |
| > 1024px (桌面) | 36px | 26px | 22px | 17px |

---

## 4. 间距系统

### 4.1 间距 Token

以 4px 为基准单位：

| Token | 数值 | 常用场景 |
|-------|------|---------|
| `--space-1` | 4px | 图标与文字间距、标签内间距 |
| `--space-2` | 8px | 组件内部紧凑间距 |
| `--space-3` | 12px | 组件内部常规间距 |
| `--space-4` | **16px** | **基准间距：卡片内边距、组件间距** |
| `--space-5` | 20px | 区域间距、标题与内容间距 |
| `--space-6` | **24px** | **区块间距、表单间距** |
| `--space-8` | 32px | 大区块间距 |
| `--space-10` | 40px | 页面内间距 |
| `--space-12` | 48px | 页面大间距 |

### 4.2 布局间距规范

```
页面左右边距:     16px（移动端）/ 32px（桌面端）
卡片内边距:       16px
卡片之间间距:     12px
标题与首个内容间距: 12px~16px
段落之间:         16px
列表项之间:       12px
表单标签与输入框:  8px
表单输入框之间:    16px
大区块之间:       24px~32px
底部导航图标与文字: 4px
底部导航上边距:    8px
```

---

## 5. 圆角系统

| Token | 数值 | 使用场景 |
|-------|------|---------|
| `--radius-none` | 0px | 图片（用作背景时） |
| `--radius-sm` | 6px | 输入框、标签、分段控制器 |
| `--radius-md` | **12px** | **按钮、小型卡片** |
| `--radius-lg` | **16px** | **常规卡片、模态内容区** |
| `--radius-xl` | **20px** | **对话框、底部弹出面板** |
| `--radius-2xl` | 24px | 全屏模态、大卡片 |
| `--radius-full` | **50%** | **头像、圆形按钮、进度环** |

> **原则：** 圆角与元素大小正相关。小元素用小圆角，大元素用大圆角。避免混合使用不同圆角级别的元素相邻摆放。

---

## 6. 阴影系统

### 6.1 阴影层级

#### 浅色模式

| 层级 | 令牌 | 数值 | 用途 |
|------|------|------|------|
| 1 | `--shadow-sm` | `0 1px 2px rgba(0,0,0,0.05)` | 普通卡片默认态 |
| 2 | `--shadow-md` | `0 4px 12px rgba(0,0,0,0.08)` | 卡片 hover、下拉菜单 |
| 3 | `--shadow-lg` | `0 8px 24px rgba(0,0,0,0.12)` | 弹窗、底部面板、Toast |
| 4 | `--shadow-xl` | `0 16px 48px rgba(0,0,0,0.16)` | 全屏模态、遮罩层 |

#### 深色模式

| 层级 | 令牌 | 数值 | 用途 |
|------|------|------|------|
| 1 | `--shadow-sm-dark` | `0 1px 2px rgba(0,0,0,0.30)` | 普通卡片默认态 |
| 2 | `--shadow-md-dark` | `0 4px 12px rgba(0,0,0,0.40)` | 卡片 hover |
| 3 | `--shadow-lg-dark` | `0 8px 24px rgba(0,0,0,0.50)` | 弹窗、Toast |
| 4 | `--shadow-xl-dark` | `0 16px 48px rgba(0,0,0,0.60)` | 全屏模态 |

### 6.2 阴影使用规范

- 卡片默认使用 `shadow-sm`，hover 时升起至 `shadow-md`
- 对话框使用 `shadow-lg`
- 底部导航栏使用顶部内阴影替代外阴影
- 避免元素同时使用边框 + 阴影
- 拖拽中的元素使用 `shadow-lg` + 轻微 scale(1.02)

---

## 7. 组件风格规范

### 7.1 Button（按钮）

| 类型 | 背景 | 文字 | 圆角 | 阴影 |
|------|------|------|------|------|
| **Primary** | 主色 `--primary-500` | 白色 | 12px | 无 |
| **Primary Hover** | `--primary-600` | 白色 | 12px | shadow-sm |
| **Primary Press** | `--primary-700` | 白色 | 12px | 无 |
| **Primary Disabled** | `--primary-300`, opacity 0.5 | 白色, opacity 0.5 | 12px | 无 |
| **Secondary** | 透明 | 主色 `--primary-500` | 12px | 无 |
| **Secondary Hover** | `--primary-50` | 主色 `--primary-600` | 12px | 无 |
| **Ghost** | 透明 | `--text-secondary` | 12px | 无 |
| **Ghost Hover** | `--bg-secondary` | `--text-primary` | 12px | 无 |
| **Danger** | `--error` | 白色 | 12px | 无 |
| **Text** | 透明 | `--primary-500` | 0px | 无 |

**尺寸规范：**

| 尺寸 | 高度 | 水平内边距 | 最小宽度 | 字号 |
|------|------|-----------|---------|------|
| sm | 32px | 12px | — | 14px |
| md | 40px | 16px | — | 14px |
| lg | 48px | 20px | — | 16px |
| xl | 56px | 24px | — | 16px |

**图标按钮：** 正方形，宽高一致。sm=32px / md=40px / lg=48px

### 7.2 Input（输入框）

| 状态 | 背景 | 边框 | 文字 |
|------|------|------|------|
| Default | `--card-bg` | `--card-border`, 1px | `--text-primary` |
| Focus | `--card-bg` | `--primary-500`, 2px | `--text-primary` |
| Hover | `--bg-secondary` | `--card-border`, 1px | `--text-primary` |
| Error | `--error-bg` | `--error`, 1px | `--text-primary` |
| Disabled | `--bg-secondary` | `--card-border`, 1px | `--text-tertiary` |
| Placeholder | — | — | `--text-tertiary` |

**尺寸：**

| 尺寸 | 高度 | 水平内边距 | 字号 |
|------|------|-----------|------|
| sm | 32px | 12px | 14px |
| md | 40px | 12px | 16px |
| lg | 48px | 16px | 16px |

> **附：** 搜索输入框左侧带 20px 搜索图标，右侧可带清除按钮
> **文本框（Textarea）：** 同上，最小高度 80px，resize: vertical

### 7.3 Card（卡片）

| 属性 | 默认值 |
|------|--------|
| 背景 | `--card-bg` |
| 圆角 | `--radius-lg` (16px) |
| 边框 | `--card-border`, 1px |
| 阴影 | `--shadow-sm` |
| 内边距 | `--space-4` (16px) |
| Hover 效果 | shadow 升至 `--shadow-md`，y 轴偏移 -2px 微上浮 |

**卡片类型：**

- **Plain Card：** 基础卡片，仅背景 + 圆角 + 阴影
- **Pressable Card：** 可点击卡片，点击有 press 动效（scale 0.98）
- **Image Card：** 上方配图，下方文字信息（图宽高比 16:9）
- **Stat Card：** 数据展示卡片，数字突出显示（如：完成率、专注时长）
- **Glass Card：** 毛玻璃卡片，用于导航栏或覆盖层

### 7.4 Dialog（对话框）

| 属性 | 默认值 |
|------|--------|
| 背景遮罩 | rgba(0,0,0,0.40) |
| 内容区背景 | `--card-bg` |
| 圆角 | `--radius-xl` (20px) |
| 阴影 | `--shadow-lg` |
| 内边距 | 24px |
| 动画 | 淡入 + scale(0.95→1.0)，200ms ease-out |
| 宽度（移动端） | 计算宽度 = 屏幕宽度 - 32px，最大 400px |
| 宽度（桌面端） | 400px ~ 520px |

**布局：**

```
┌──────────────────────────┐
│  Icon (可选)              │  ← 顶部居中或左对齐
│  Title                    │  ← H3, 居中
│  Description (可选)       │  ← Body, text-secondary
│  ───── divider ─────      │
│  Content Area             │
│  ───── divider ─────      │
│  [Cancel]     [Confirm]   │  ← 按钮区域，右对齐或并排
└──────────────────────────┘
```

**特殊类型：**

- **Alert Dialog：** 仅确认按钮，无取消
- **Confirm Dialog：** 取消 + 确认
- **Input Dialog：** 含输入框
- **Fullscreen Dialog：** 覆盖全屏，圆角 0，带关闭 X

### 7.5 Bottom Navigation（底部导航栏）

| 属性 | 默认值 |
|------|--------|
| 背景 | 毛玻璃 `--glass-bg` |
| 顶部边框 | 无（用毛玻璃分割） |
| 高度 | 64px（含 safe-area-bottom） |
| 圆角 | 顶部 16px（可选） |
| 阴影 | 无（毛玻璃自带） |

**Item 规范：**

| 状态 | 图标颜色 | 文字颜色 |
|------|---------|---------|
| Active | `--primary-500` | `--primary-500` |
| Inactive | `--text-tertiary` | `--text-tertiary` |
| Active 图标 | filled 样式 | — |
| Inactive 图标 | outline 样式 | — |

**最大 5 项，最小 3 项。**
**选中项伴随微动效：图标向上弹跳 2px，200ms ease。**

### 7.6 Tab（标签页）

| 属性 | 默认值 |
|------|--------|
| 类型 | Underline + Pill 混合（移动端 Pill，桌面端 Underline） |
| 指示条高度 | 2px（Underline）/ 全高（Pill） |
| 指示条圆角 | 2px（Underline）/ 8px（Pill） |
| 指示条颜色 | `--primary-500` |
| 未选中文字 | `--text-secondary` |
| 选中文字 | `--text-primary` |

**Pill 类型（移动端推荐）：**

```
[  今日  ] [  本周  ] [  本月  ]
```

- 选中 pill 背景：`--primary-50` → 文字 `--primary-600`
- 未选中 pill：透明 → 文字 `--text-secondary`

### 7.7 Progress（进度条）

| 类型 | 颜色 | 高度 | 圆角 | 动画 |
|------|------|------|------|------|
| Linear (blue) | `--primary-500` | 6px | 3px | width transition 300ms ease |
| Linear (green) | `--secondary-500` | 6px | 3px | width transition 300ms ease |
| Linear (success) | `--success` | 6px | 3px | width transition 300ms ease |
| Linear (thin) | `--primary-500` | 3px | 1.5px | 同上 |
| Circular | `--primary-500` (stroke) | 6px (stroke) | — | stroke-dashoffset 400ms ease |

**圆形进度环：**
- 直径：48px（小）/ 64px（中）/ 80px（大）
- 环厚度：6px
- 背景环色：`--bg-tertiary`
- 进度数值居中显示，字体 Caption

### 7.8 Badge（徽章）

| 类型 | 背景 | 文字 | 圆角 |
|------|------|------|------|
| **Primary** | `--primary-100` | `--primary-700` | 4px |
| **Success** | `--success-bg` | `--success` | 4px |
| **Warning** | `--warning-bg` | `--warning` | 4px |
| **Error** | `--error-bg` | `--error` | 4px |
| **Neutral** | `--bg-secondary` | `--text-secondary` | 4px |
| **Dot** | `--error` | — | 50% |

**尺寸：**

| 尺寸 | 高度 | 水平内边距 | 字号 |
|------|------|-----------|------|
| sm | 18px | 6px | 11px |
| md | 22px | 8px | 12px |
| lg | 26px | 10px | 14px |

> Dot 徽章用于通知红点：直径 8px，可带数字时变为 sm badge

### 7.9 Toast（轻提示）

| 属性 | 默认值 |
|------|--------|
| 位置 | 顶部（safe-area-top 下方 16px） |
| 背景 | `--text-primary`（浅色）/ `--card-bg`（深色） |
| 文字 | `--text-inverse`（浅色）/ `--text-primary`（深色） |
| 圆角 | `--radius-md` (12px) |
| 阴影 | `--shadow-lg` |
| 内边距 | 12px 16px |
| 动画 | 从上滑入 + 淡出，250ms ease |
| 自动消失 | 3s（普通）/ 5s（带操作按钮） |
| 最大宽度 | 400px |

**类型：**

```
[✓] 打卡成功！                  ← Success Toast
[ℹ] 网络连接已恢复              ← Info Toast
[!] 已超过每日卡路里上限        ← Warning Toast
[✕] 保存失败，请重试            ← Error Toast
```

> Toast 不阻断用户操作。如需阻断操作，请使用 Dialog。

### 7.10 Skeleton（骨架屏）

| 属性 | 默认值 |
|------|--------|
| 基础色（浅色） | `--bg-secondary` (#F1F5F9) |
| 高光色（浅色） | `--bg-tertiary` (#E2E8F0) |
| 基础色（深色） | `--bg-tertiary` (#334155) |
| 高光色（深色） | `--card-border` (#475569) |
| 动画 | shimmer effect, 1.5s infinite |

**使用规范：**
- 每个内容区块在加载时必须有对应的 skeleton
- skeleton 形状应尽量接近实际内容比例
- 文字行用高度 14px 的矩形，最后一行宽度 60%
- 卡片用 16px 圆角矩形，保持卡片比例
- 头像用 50% 圆角的正方形

---

## 8. 动效规范

### 8.1 过渡时间

| 场景 | 时长 | 缓动函数 |
|------|------|---------|
| 按钮 hover/press | 150ms | ease |
| 页面切换 | 300ms | ease-in-out |
| 弹窗出现 | 200ms | ease-out |
| 弹窗消失 | 150ms | ease-in |
| 卡片 hover 上浮 | 200ms | ease |
| 进度条填充 | 300ms | ease-out |
| Toast 出现/消失 | 250ms | ease |
| 底部面板弹出 | 300ms | ease-out (spring) |

### 8.2 页面过渡

- 向前导航：页面从右滑入（300ms）
- 返回导航：页面从左滑入（300ms）
- Tab 切换：无滑动，立即切换（200ms 内容淡入）
- 全屏模态：从底部上滑（300ms）

### 8.3 加载状态

- 首次加载：使用 skeleton screen
- 下拉刷新：使用原生 overscroll + 自定义刷新指示器
- 局部加载：内联 spinner（16px 或 20px）
- 提交按钮：按钮内部显示 spinner，按钮文字隐藏，按钮宽度保持不变

---

## 9. 图标系统

### 9.1 图标风格

- **图标库：** Lucide Icons（与 shadcn/ui 生态一致）
- **风格：** Outline，stroke-width 1.5px
- **尺寸：** 16px / 20px / 24px / 32px
- **颜色：** 继承父元素 color，或使用 `currentColor`

### 9.2 图标使用规范

| 位置 | 尺寸 | 说明 |
|------|------|------|
| 底部导航 | 24px | filled state / outline state |
| 列表项前缀 | 20px | 左对齐 |
| 按钮内嵌 | 16px~18px | 与文字间距 4px |
| 空状态 | 64px~96px | 居中，低不透明度 |
| 通知/状态 | 16px | 内嵌于 Badge 或 Toast |
| 头像/品牌 | 32px~40px | 品牌图标 |

---

## 10. 响应式断点

| 断点名称 | 最小宽度 | 布局策略 |
|----------|---------|---------|
| mobile | — | 单列布局，底部导航 |
| tablet-sm | 640px | 单列加宽，底部导航 |
| tablet | 768px | 双列布局，侧边导航（可选） |
| desktop | 1024px | 双列/三列，侧边导航 |
| wide | 1280px | 最大宽度 1200px 居中显示 |

**移动端优先策略：**
- 所有页面从移动端设计开始
- 桌面端增加侧边栏、多列布局、快捷键支持
- 桌面端卡片宽度 max-width: 400px，多列时自适应

---

## 11. 页面布局模板

### 11.1 移动端标准布局

```
┌──────────────────────────┐
│    Status Bar (safe)      │
├──────────────────────────┤
│  ← Back    Title    [ ]   │  ← Navigation Bar (44px, glass)
├──────────────────────────┤
│                          │
│   Content Area           │
│   (scrollable)           │
│                          │
│                          │
│                          │
├──────────────────────────┤
│  Tab1 Tab2 Tab3 Tab4 Tab5│  ← Bottom Nav (64px, glass)
└──────────────────────────┘
```

### 11.2 桌面端标准布局

```
┌────────────────────────────────────────────────┐
│  Status Bar (safe)                              │
├──────────┬─────────────────────────────────────┤
│          │  ← Back    Title    [Profile] [ ]    │
│  Sidebar │──────────────────────────────────────│
│          │                                      │
│  Logo    │   Content Area                       │
│  Nav1 ──►│   (2-column grid)                    │
│  Nav2    │   ┌──────┐ ┌──────┐                  │
│  Nav3    │   │Card  │ │Card  │                  │
│  Nav4    │   └──────┘ └──────┘                  │
│  Nav5    │                                      │
│          │                                      │
├──────────┴─────────────────────────────────────┤
│  Footer / Mini Player (optional)                │
└────────────────────────────────────────────────┘
```

---

## 12. 设计资源

### 12.1 设计系统组件索引

| # | 组件 | 规范位置 |
|---|------|---------|
| 1 | Button | §7.1 |
| 2 | Input / Textarea | §7.2 |
| 3 | Card | §7.3 |
| 4 | Dialog | §7.4 |
| 5 | Bottom Navigation | §7.5 |
| 6 | Tab | §7.6 |
| 7 | Progress (Linear/Circular) | §7.7 |
| 8 | Badge | §7.8 |
| 9 | Toast | §7.9 |
| 10 | Skeleton | §7.10 |

### 12.2 Tailwind CSS 配置示例

> 以下为 tailwind.config.ts 中需要配置的设计令牌（示意，非完整配置）

```typescript
// tailwind.config.ts — 设计令牌配置片段
export default {
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#EFF6FF',
          100: '#DBEAFE',
          200: '#BFDBFE',
          300: '#93C5FD',
          400: '#60A5FA',
          500: '#4F8EF7',
          600: '#3B82F6',
          700: '#2563EB',
          800: '#1D4ED8',
          900: '#1E3A8A',
        },
        secondary: {
          50: '#ECFDF5',
          100: '#D1FAE5',
          400: '#34D399',
          500: '#5FD3B3',
          600: '#10B981',
        },
        neutral: {
          bg: '#F8FAFC',
          'bg-secondary': '#F1F5F9',
          'bg-tertiary': '#E2E8F0',
        },
      },
      spacing: {
        '1': '4px',
        '2': '8px',
        '3': '12px',
        '4': '16px',
        '5': '20px',
        '6': '24px',
        '8': '32px',
        '10': '40px',
        '12': '48px',
      },
      borderRadius: {
        'sm': '6px',
        'md': '12px',
        'lg': '16px',
        'xl': '20px',
        '2xl': '24px',
      },
      boxShadow: {
        'sm': '0 1px 2px rgba(0,0,0,0.05)',
        'md': '0 4px 12px rgba(0,0,0,0.08)',
        'lg': '0 8px 24px rgba(0,0,0,0.12)',
        'xl': '0 16px 48px rgba(0,0,0,0.16)',
      },
      fontFamily: {
        sans: ["'HarmonyOS Sans'", "'PingFang SC'", ...],
        mono: ["'JetBrains Mono'", ...],
      },
      fontSize: {
        'h1': ['28px', { lineHeight: '36px', fontWeight: '700' }],
        'h2': ['22px', { lineHeight: '30px', fontWeight: '600' }],
        'h3': ['18px', { lineHeight: '26px', fontWeight: '600' }],
        'body': ['16px', { lineHeight: '26px', fontWeight: '400' }],
        'caption': ['14px', { lineHeight: '20px', fontWeight: '500' }],
        'small': ['12px', { lineHeight: '18px', fontWeight: '400' }],
      },
    },
  },
}
```

---

## 13. 空状态 & 错误状态设计

### 13.1 空状态

| 场景 | 图标 | 标题 | 描述 | 操作按钮 |
|------|------|------|------|---------|
| 今日无计划 | 📋 | 今天还没有计划 | AI 正在为你规划明天的任务 | 手动添加 |
| 无打卡记录 | 📊 | 还没有打卡记录 | 开始第一天打卡吧！ | 去打卡 |
| 无饮食记录 | 🍽️ | 还没有记录饮食 | 记录今天的饮食开始追踪 | 添加记录 |
| 无健身记录 | 💪 | 今天还没健身 | 动起来！记录你的训练 | 开始训练 |
| 搜索无结果 | 🔍 | 没有找到相关内容 | 试试换个关键词搜索 | — |

### 13.2 错误状态

| 场景 | 提示 | 操作 |
|------|------|------|
| 网络错误 | 网络连接似乎断开了 | 重试按钮 |
| 加载失败 | 数据加载失败，请稍后重试 | 重试按钮 |
| 服务器错误 | 服务器繁忙，请稍后再试 | 返回首页 |
| 登录过期 | 登录已过期，请重新登录 | 重新登录 |

---

## 14. 无障碍规范

| 原则 | 实现方式 |
|------|---------|
| 颜色对比度 | 正文 ≥ 4.5:1，大文字 ≥ 3:1 |
| 可点击区域 | 最小 44×44pt |
| 焦点管理 | 键盘可操作，focus 状态可见 |
| 屏幕阅读 | 所有图标按钮必须有 aria-label |
| 动画可关闭 | prefers-reduced-motion 支持 |
| 字体缩放 | 支持浏览器字体缩放，不导致布局溢出 |

---

## 15. 版本记录

| 版本 | 日期 | 修改内容 | 修改人 |
|------|------|---------|--------|
| v1.0 | 2026-07-16 | 初稿完成 | Codex |
