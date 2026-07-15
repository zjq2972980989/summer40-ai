'use client';

import { create } from 'zustand';

interface TimerStore {
  isRunning: boolean;
  seconds: number;
  currentTaskId: string | null;
  startTime: number | null;
  intervalId: ReturnType<typeof setInterval> | null;

  start: (taskId?: string) => void;
  pause: () => void;
  resume: () => void;
  stop: () => void;
  reset: () => void;
  getFormattedTime: () => string;
}

const useTimerStore = create<TimerStore>((set, get) => ({
  isRunning: false,
  seconds: 0,
  currentTaskId: null,
  startTime: null,
  intervalId: null,

  start: (taskId) => {
    const state = get();
    if (state.intervalId) clearInterval(state.intervalId);

    const startTime = Date.now();
    const prevSeconds = taskId === state.currentTaskId ? state.seconds : 0;

    const intervalId = setInterval(() => {
      set({ seconds: prevSeconds + Math.floor((Date.now() - startTime) / 1000) });
    }, 1000);

    set({
      isRunning: true,
      seconds: prevSeconds,
      currentTaskId: taskId || state.currentTaskId,
      startTime,
      intervalId,
    });
  },

  pause: () => {
    const state = get();
    if (state.intervalId) {
      clearInterval(state.intervalId);
    }
    set({ isRunning: false, intervalId: null });
  },

  resume: () => {
    const state = get();
    if (state.isRunning) return;

    const startTime = Date.now();
    const intervalId = setInterval(() => {
      const s = get();
      set({ seconds: s.seconds + Math.floor((Date.now() - startTime) / 1000) });
    }, 1000);

    set({ isRunning: true, startTime, intervalId });
  },

  stop: () => {
    const state = get();
    if (state.intervalId) {
      clearInterval(state.intervalId);
    }
    set({
      isRunning: false,
      currentTaskId: null,
      startTime: null,
      intervalId: null,
    });
  },

  reset: () => {
    const state = get();
    if (state.intervalId) {
      clearInterval(state.intervalId);
    }
    set({
      isRunning: false,
      seconds: 0,
      currentTaskId: null,
      startTime: null,
      intervalId: null,
    });
  },

  getFormattedTime: () => {
    const totalSeconds = get().seconds;
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const secs = totalSeconds % 60;

    if (hours > 0) {
      return `${hours}:${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    }
    return `${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  },
}));

export { useTimerStore };
