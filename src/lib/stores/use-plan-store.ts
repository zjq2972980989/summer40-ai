'use client';

import { create } from 'zustand';

// --- Types ---
export interface Task {
  id: string;
  title: string;
  description?: string;
  status: 'todo' | 'in_progress' | 'done' | 'cancelled';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  category: string;
  estimatedMinutes?: number;
  actualMinutes?: number;
  dueDate?: string;
  createdAt: string;
  userId: string;
}

export interface DailyPlan {
  id: string;
  userId: string;
  date: string;
  tasks: Task[];
  totalEstimatedMinutes: number;
  totalActualMinutes: number;
  notes?: string;
}

// --- Store Interface ---
interface PlanStore {
  currentPlan: DailyPlan | null;
  tasks: Task[];
  isLoading: boolean;
  error: string | null;

  setCurrentPlan: (plan: DailyPlan) => void;
  setTasks: (tasks: Task[]) => void;
  addTask: (task: Task) => void;
  updateTaskStatus: (taskId: string, status: Task['status']) => void;
  updateTask: (taskId: string, updates: Partial<Task>) => void;
  removeTask: (taskId: string) => void;
  loadTodayPlan: (userId: string) => Promise<void>;
  clearPlan: () => void;
}

const usePlanStore = create<PlanStore>((set, get) => ({
  currentPlan: null,
  tasks: [],
  isLoading: false,
  error: null,

  setCurrentPlan: (plan) => set({ currentPlan: plan, tasks: plan.tasks }),

  setTasks: (tasks) => set({ tasks }),

  addTask: (task) =>
    set((state) => ({
      tasks: [...state.tasks, task],
      currentPlan: state.currentPlan
        ? {
            ...state.currentPlan,
            tasks: [...state.currentPlan.tasks, task],
            totalEstimatedMinutes:
              state.currentPlan.totalEstimatedMinutes + (task.estimatedMinutes || 0),
          }
        : null,
    })),

  updateTaskStatus: (taskId, status) =>
    set((state) => {
      const updatedTasks = state.tasks.map((t) =>
        t.id === taskId ? { ...t, status } : t
      );
      return {
        tasks: updatedTasks,
        currentPlan: state.currentPlan
          ? { ...state.currentPlan, tasks: updatedTasks.filter((t) => t.id === taskId ? { ...t, status } : t) }
          : null,
      };
    }),

  updateTask: (taskId, updates) =>
    set((state) => {
      const updatedTasks = state.tasks.map((t) =>
        t.id === taskId ? { ...t, ...updates } : t
      );
      const plan = state.currentPlan;
      return {
        tasks: updatedTasks,
        currentPlan: plan
          ? {
              ...plan,
              tasks: plan.tasks.map((t) =>
                t.id === taskId ? { ...t, ...updates } : t
              ),
              totalEstimatedMinutes: plan.tasks.reduce(
                (sum, t) => sum + (t.id === taskId ? (updates.estimatedMinutes ?? t.estimatedMinutes ?? 0) : (t.estimatedMinutes ?? 0)),
                0
              ),
              totalActualMinutes: plan.tasks.reduce(
                (sum, t) => sum + (t.id === taskId ? (updates.actualMinutes ?? t.actualMinutes ?? 0) : (t.actualMinutes ?? 0)),
                0
              ),
            }
          : null,
      };
    }),

  removeTask: (taskId) =>
    set((state) => ({
      tasks: state.tasks.filter((t) => t.id !== taskId),
      currentPlan: state.currentPlan
        ? {
            ...state.currentPlan,
            tasks: state.currentPlan.tasks.filter((t) => t.id !== taskId),
            totalEstimatedMinutes: state.currentPlan.tasks
              .filter((t) => t.id !== taskId)
              .reduce((sum, t) => sum + (t.estimatedMinutes || 0), 0),
          }
        : null,
    })),

  loadTodayPlan: async (userId) => {
    set({ isLoading: true, error: null });
    try {
      const today = new Date().toISOString().split('T')[0];
      // Placeholder: fetch from API
      // const response = await fetch(`/api/plans/${userId}/${today}`);
      // const data = await response.json();
      // set({ currentPlan: data, tasks: data.tasks, isLoading: false });

      // TODO: Replace with actual API call
      set({ isLoading: false });
    } catch (err) {
      set({
        error: err instanceof Error ? err.message : 'Failed to load plan',
        isLoading: false,
      });
    }
  },

  clearPlan: () => set({ currentPlan: null, tasks: [] }),
}));

export { usePlanStore };
