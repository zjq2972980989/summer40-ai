'use client';

import { useState, useRef, useCallback, useEffect } from 'react';

export type TimerMode = 'pomodoro' | 'short_break' | 'long_break';

const MODE_DURATION: Record<TimerMode, number> = {
  pomodoro: 25 * 60,
  short_break: 5 * 60,
  long_break: 15 * 60,
};

export interface TimerState {
  seconds: number;
  isRunning: boolean;
  mode: TimerMode;
}

export function useTimer(initialMode: TimerMode = 'pomodoro') {
  const [mode, setMode] = useState<TimerMode>(initialMode);
  const [seconds, setSeconds] = useState(MODE_DURATION[initialMode]);
  const [isRunning, setIsRunning] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const onCompleteRef = useRef<(() => void) | null>(null);

  const clearTimer = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  const tick = useCallback(() => {
    setSeconds((prev) => {
      if (prev <= 1) {
        clearTimer();
        setIsRunning(false);
        onCompleteRef.current?.();
        return 0;
      }
      return prev - 1;
    });
  }, [clearTimer]);

  const start = useCallback(() => {
    if (seconds <= 0) {
      setSeconds(MODE_DURATION[mode]);
    }
    setIsRunning(true);
    clearTimer();
    intervalRef.current = setInterval(tick, 1000);
  }, [seconds, mode, clearTimer, tick]);

  const pause = useCallback(() => {
    clearTimer();
    setIsRunning(false);
  }, [clearTimer]);

  const resume = useCallback(() => {
    if (seconds > 0) {
      setIsRunning(true);
      clearTimer();
      intervalRef.current = setInterval(tick, 1000);
    }
  }, [seconds, clearTimer, tick]);

  const stop = useCallback(() => {
    clearTimer();
    setIsRunning(false);
    setSeconds(0);
  }, [clearTimer]);

  const reset = useCallback(() => {
    clearTimer();
    setIsRunning(false);
    setSeconds(MODE_DURATION[mode]);
  }, [clearTimer, mode]);

  const switchMode = useCallback(
    (newMode: TimerMode) => {
      clearTimer();
      setIsRunning(false);
      setMode(newMode);
      setSeconds(MODE_DURATION[newMode]);
    },
    [clearTimer]
  );

  const setOnComplete = useCallback((callback: () => void) => {
    onCompleteRef.current = callback;
  }, []);

  // Cleanup on unmount
  useEffect(() => {
    return () => clearTimer();
  }, [clearTimer]);

  return {
    seconds,
    isRunning,
    mode,
    start,
    pause,
    resume,
    stop,
    reset,
    switchMode,
    setOnComplete,
    progress: 1 - seconds / MODE_DURATION[mode],
    formatted: ${String(Math.floor(seconds / 60)).padStart(2, '0')}:,
  };
}
