'use client'

export type TaskType = 'study' | 'fitness' | 'general'
export type TaskStatus = 'pending' | 'in_progress' | 'completed' | 'cancelled'
export type TaskPriority = 'low' | 'medium' | 'high'
export type ResourceType = 'bilibili' | 'fenbi'
export type TimeSlot = 'morning' | 'afternoon' | 'evening'
export type FocusMode = 'focus' | 'shortBreak' | 'longBreak'
export type FocusStatus = 'idle' | 'focusing' | 'resting' | 'paused' | 'completed'

export interface StudyDetail {
  courseName: string
  chapter: string
  resourceUrl?: string
  resourceType?: ResourceType
}

export interface FitnessDetail {
  exerciseName: string
  sets: number
  reps: number
  weight?: number
  imageUrl?: string
  description?: string
  notes?: string
}

export interface Task {
  id: string
  title: string
  estimatedDuration: number
  status: TaskStatus
  priority: TaskPriority
  type: TaskType
  time?: string
  study?: StudyDetail
  fitness?: FitnessDetail
}

export interface DayInfo {
  dayNumber: number
  date: string
  completionRate: number
}

export interface FocusSession {
  id: string
  mode: FocusMode
  duration: number
  completedTasks: number
  tomatoCount: number
  startTime: string
  endTime?: string
}

export interface Subject {
  id: string
  name: string
  icon: string
  progress: number
  color: string
}

export interface Exercise {
  id: string
  name: string
  sets: number
  reps: number
  weight?: number
  imageUrl?: string
  description: string
  notes: string
  completed: boolean
  currentSet: number
}
