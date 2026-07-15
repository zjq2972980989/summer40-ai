// ===== 用户相关 =====

export interface User {
  id: string
  email: string
  name: string | null
  avatarUrl: string | null
  createdAt: string
}

// ===== 每日计划 =====

export type PlanStatus = 'active' | 'completed' | 'cancelled'

export interface DailyPlan {
  id: string
  userId: string
  date: string
  totalStudyMinutes: number
  totalFitnessMinutes: number
  status: PlanStatus
  aiSummary: string | null
  goals: string[] | null
  stats: PlanStats | null
  tasks?: Task[]
}

export interface PlanStats {
  completedTasks: number
  totalTasks: number
  completionRate: number
  focusMinutes: number
}

// ===== 任务 =====

export type TaskType = 'study' | 'fitness' | 'diet' | 'rest'
export type TaskPriority = 1 | 2 | 3
export type TaskStatus = 'todo' | 'in_progress' | 'done' | 'skipped'

export interface Task {
  id: string
  planId: string
  type: TaskType
  title: string
  description: string | null
  estimatedMinutes: number
  actualMinutes: number
  priority: TaskPriority
  status: TaskStatus
  sortOrder: number
  category: string | null
  subject: string | null
  resourceUrl: string | null
  resourceType: string | null
  createdAt: string
}

// ===== 健身记录 =====

export interface ExerciseDetail {
  id: string
  taskId: string
  exerciseName: string
  sets: number
  reps: number
  weight: number
  notes: string | null
  imageUrl: string | null
  videoUrl: string | null
}

export interface ExerciseSet {
  setNumber: number
  reps: number
  weight: number
  completed: boolean
}

// ===== 专注会话 =====

export type FocusStatus = 'active' | 'completed' | 'interrupted'

export interface FocusSession {
  id: string
  taskId: string
  startedAt: string
  endedAt: string | null
  durationMinutes: number
}

// ===== AI 消息 =====

export type MessageRole = 'user' | 'assistant' | 'system'
export type MessageType = 'chat' | 'suggestion' | 'schedule' | 'summary'

export interface AIMessage {
  id: string
  userId: string
  role: MessageRole
  content: string
  createdAt: string
  messageType: MessageType
}

// ===== 身体指标 =====

export interface BodyMetric {
  id: string
  userId: string
  date: string
  weight: number | null
  waistCircumference: number | null
  hipCircumference: number | null
}

// ===== 饮食 =====

export type MealType = 'breakfast' | 'lunch' | 'dinner' | 'snack'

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
  userId: string
  date: string
  mealType: MealType
  foods: MealFood[]
  calories: number
  notes: string | null
}

// ===== 学习进度 =====

export interface StudyProgress {
  id: string
  userId: string
  subject: string
  totalProgressPercent: number
  totalLessons: number
  completedLessons: number
}

// ===== 统计 =====

export interface StatsOverview {
  today: TodayStats
  weekly: WeeklyStats
  allTime: AllTimeStats
}

export interface TodayStats {
  completedTasks: number
  totalTasks: number
  focusMinutes: number
  studyMinutes: number
  fitnessMinutes: number
}

export interface WeeklyStats {
  totalFocusMinutes: number
  totalTasksCompleted: number
  averageCompletionRate: number
  streakDays: number
}

export interface AllTimeStats {
  totalFocusMinutes: number
  totalTasksCompleted: number
  maxStreak: number
  currentStreak: number
}

export interface TrendPoint {
  date: string
  value: number
}

// ===== API 响应 =====

export interface ApiResponse<T> {
  code: number
  data: T
  message: string
}

export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  pageSize: number
}

// ===== 导航 =====

export interface NavItem {
  label: string
  href: string
  icon: string
}

// ===== 主题 =====

export type Theme = 'light' | 'dark' | 'system'
