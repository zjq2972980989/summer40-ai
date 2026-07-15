import { create } from 'zustand'
import type { Task, FocusSession, FocusMode, FocusStatus, Subject, Exercise, DayInfo } from '@/components/types'

export interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: string
}

export interface DietMeal {
  id: string
  name: string
  type: 'breakfast' | 'lunch' | 'dinner' | 'snack'
  foods: { name: string; amount: string; calories?: number }[]
  notes: string
  time: string
}

export interface WaterRecord {
  id: string
  amount: number
  time: string
}

export interface MoodRecord {
  date: string
  mood: 'happy' | 'neutral' | 'sad'
}

export interface AppSettings {
  studyGoalHours: number
  fitnessGoalMinutes: number
  focusDuration: number
  shortBreakDuration: number
  longBreakDuration: number
  darkMode: boolean
  notificationsEnabled: boolean
}

interface AppStore {
  // User
  user: { name: string; nickname: string; email: string } | null
  isLoggedIn: boolean
  isRegisterMode: boolean
  setUser: (user: AppStore['user']) => void
  setLoggedIn: (v: boolean) => void
  setRegisterMode: (v: boolean) => void

  // Day
  dayInfo: DayInfo
  setDayInfo: (info: DayInfo) => void

  // Tasks
  tasks: Task[]
  setTasks: (tasks: Task[]) => void
  updateTaskStatus: (id: string, status: Task['status']) => void

  // Mood
  todayMood: MoodRecord | null
  setTodayMood: (mood: MoodRecord) => void

  // Focus
  focusMode: FocusMode
  focusStatus: FocusStatus
  focusTimeLeft: number
  tomatoCount: number
  focusSessions: FocusSession[]
  setFocusMode: (mode: FocusMode) => void
  setFocusStatus: (status: FocusStatus) => void
  setFocusTimeLeft: (t: number) => void
  setTomatoCount: (n: number) => void
  addFocusSession: (session: FocusSession) => void

  // Subjects
  subjects: Subject[]
  setSubjects: (subjects: Subject[]) => void

  // Fitness
  exercises: Exercise[]
  setExercises: (exercises: Exercise[]) => void
  toggleExercise: (id: string) => void
  updateExerciseSet: (id: string, currentSet: number) => void

  // AI Chat
  chatMessages: ChatMessage[]
  addChatMessage: (msg: ChatMessage) => void
  clearChat: () => void

  // Diet
  meals: DietMeal[]
  waterRecords: WaterRecord[]
  addMeal: (meal: DietMeal) => void
  updateMeal: (id: string, data: Partial<DietMeal>) => void
  addWaterRecord: (record: WaterRecord) => void

  // Stats
  statsHistory: { date: string; studyHours: number; fitnessMinutes: number }[]
  setStatsHistory: (data: AppStore['statsHistory']) => void

  // Settings
  settings: AppSettings
  updateSettings: (s: Partial<AppSettings>) => void
}

const defaultDayInfo: DayInfo = {
  dayNumber: 1,
  date: new Date().toISOString().split('T')[0] ?? '',
  completionRate: 0,
}

const defaultSettings: AppSettings = {
  studyGoalHours: 6,
  fitnessGoalMinutes: 60,
  focusDuration: 25,
  shortBreakDuration: 5,
  longBreakDuration: 15,
  darkMode: false,
  notificationsEnabled: true,
}

export const useAppStore = create<AppStore>((set) => ({
  user: null,
  isLoggedIn: false,
  isRegisterMode: false,
  setUser: (user) => set({ user }),
  setLoggedIn: (v) => set({ isLoggedIn: v }),
  setRegisterMode: (v) => set({ isRegisterMode: v }),

  dayInfo: defaultDayInfo,
  setDayInfo: (info) => set({ dayInfo: info }),

  tasks: [],
  setTasks: (tasks) => set({ tasks }),
  updateTaskStatus: (id, status) =>
    set((s) => ({
      tasks: s.tasks.map((t) => (t.id === id ? { ...t, status } : t)),
    })),

  todayMood: null,
  setTodayMood: (mood) => set({ todayMood: mood }),

  focusMode: 'focus',
  focusStatus: 'idle',
  focusTimeLeft: 25 * 60,
  tomatoCount: 0,
  focusSessions: [],
  setFocusMode: (mode) => set({ focusMode: mode }),
  setFocusStatus: (status) => set({ focusStatus: status }),
  setFocusTimeLeft: (t) => set({ focusTimeLeft: t }),
  setTomatoCount: (n) => set({ tomatoCount: n }),
  addFocusSession: (session) =>
    set((s) => ({ focusSessions: [...s.focusSessions, session] })),

  subjects: [],
  setSubjects: (subjects) => set({ subjects }),

  exercises: [],
  setExercises: (exercises) => set({ exercises }),
  toggleExercise: (id) =>
    set((s) => ({
      exercises: s.exercises.map((e) =>
        e.id === id ? { ...e, completed: !e.completed } : e
      ),
    })),
  updateExerciseSet: (id, currentSet) =>
    set((s) => ({
      exercises: s.exercises.map((e) =>
        e.id === id ? { ...e, currentSet } : e
      ),
    })),

  chatMessages: [],
  addChatMessage: (msg) =>
    set((s) => ({ chatMessages: [...s.chatMessages, msg] })),
  clearChat: () => set({ chatMessages: [] }),

  meals: [],
  waterRecords: [],
  addMeal: (meal) => set((s) => ({ meals: [...s.meals, meal] })),
  updateMeal: (id, data) =>
    set((s) => ({
      meals: s.meals.map((m) => (m.id === id ? { ...m, ...data } : m)),
    })),
  addWaterRecord: (record) =>
    set((s) => ({ waterRecords: [...s.waterRecords, record] })),

  statsHistory: [],
  setStatsHistory: (data) => set({ statsHistory: data }),

  settings: defaultSettings,
  updateSettings: (s) =>
    set((state) => ({ settings: { ...state.settings, ...s } })),
}))
