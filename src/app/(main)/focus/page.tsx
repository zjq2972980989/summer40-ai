"use client"

import { useState, useEffect, useCallback, useRef } from "react"
import { Play, Pause, Square, RotateCcw, Coffee, Brain, Moon } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useAppStore } from "@/lib/stores/store"
import type { FocusMode, FocusStatus } from "@/components/types"

const MODE_CONFIG: Record<FocusMode, { label: string; duration: number; icon: React.ReactNode; color: string }> = {
  focus: { label: "专注", duration: 25, icon: <Brain className="w-4 h-4" />, color: "#4F8EF7" },
  shortBreak: { label: "短休", duration: 5, icon: <Coffee className="w-4 h-4" />, color: "#5FD3B3" },
  longBreak: { label: "长休", duration: 15, icon: <Moon className="w-4 h-4" />, color: "#8B5CF6" },
}

const ALL_MODES: FocusMode[] = ["focus", "shortBreak", "longBreak"]

export default function FocusPage() {
  const {
    focusMode,
    focusStatus,
    focusTimeLeft,
    tomatoCount,
    setFocusMode,
    setFocusStatus,
    setFocusTimeLeft,
    setTomatoCount,
    addFocusSession,
  } = useAppStore()

  const [showSummary, setShowSummary] = useState(false)
  const [sessionHistory, setSessionHistory] = useState<
    { mode: FocusMode; duration: number; completedAt: string }[]
  >([])

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const totalSeconds = MODE_CONFIG[focusMode].duration * 60

  const clearTimer = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }
  }, [])

  useEffect(() => {
    if (focusStatus === "focusing" || focusStatus === "resting") {
      intervalRef.current = setInterval(() => {
        setFocusTimeLeft(focusTimeLeft - 1)
      }, 1000)
    }
    return clearTimer
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [focusStatus])

  useEffect(() => {
    if (focusTimeLeft <= 0 && (focusStatus === "focusing" || focusStatus === "resting")) {
      clearTimer()
      const entry = { mode: focusMode, duration: MODE_CONFIG[focusMode].duration, completedAt: new Date().toISOString() }
      setSessionHistory((prev) => [...prev, entry])
      if (focusMode === "focus") {
        setTomatoCount(tomatoCount + 1)
      }
      if (focusMode === "focus") {
        setFocusMode("shortBreak")
        setFocusTimeLeft(5 * 60)
        setFocusStatus("resting")
      } else {
        setFocusStatus("completed")
        setShowSummary(true)
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [focusTimeLeft])

  const handleStart = () => {
    setFocusStatus(focusMode === "focus" ? "focusing" : "resting")
    setShowSummary(false)
  }

  const handlePause = () => {
    clearTimer()
    setFocusStatus("paused")
  }

  const handleResume = () => {
    setFocusStatus(focusMode === "focus" ? "focusing" : "resting")
  }

  const handleStop = () => {
    clearTimer()
    setFocusStatus("idle")
    setFocusTimeLeft(MODE_CONFIG[focusMode].duration * 60)
    setShowSummary(false)
  }

  const handleModeChange = (mode: FocusMode) => {
    if (focusStatus === "focusing" || focusStatus === "resting" || focusStatus === "paused") return
    clearTimer()
    setFocusMode(mode)
    setFocusTimeLeft(MODE_CONFIG[mode].duration * 60)
    setFocusStatus("idle")
  }

  const minutes = Math.floor(focusTimeLeft / 60)
  const seconds = focusTimeLeft % 60
  const timerDisplay = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`
  const progress = totalSeconds > 0 ? ((totalSeconds - focusTimeLeft) / totalSeconds) * 100 : 0
  const isActive = focusStatus === "focusing" || focusStatus === "resting"

  return (
    <div className="min-h-screen bg-[#F8FAFC] px-5 py-6 flex flex-col">
      <h1 className="text-xl font-bold text-[#0F172A] text-center mb-6">专注</h1>

      {/* Mode Switcher */}
      <div className="flex justify-center gap-2 mb-8">
        {ALL_MODES.map((mode) => {
          const cfg = MODE_CONFIG[mode]
          const isActive = focusMode === mode
          return (
            <button
              key={mode}
              type="button"
              onClick={() => handleModeChange(mode)}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-all ${
                isActive
                  ? "bg-white shadow-sm border-2 border-[#4F8EF7] text-[#4F8EF7]"
                  : "text-[#64748B] hover:text-[#334155]"
              }`}
            >
              {cfg.icon}
              {cfg.label}
            </button>
          )
        })}
      </div>

      {/* Timer */}
      <Card className="mx-auto w-full max-w-xs mb-6">
        <CardContent className="p-8 flex flex-col items-center">
          {/* Progress ring */}
          <div className="relative mb-4">
            <svg width="200" height="200" className="transform -rotate-90">
              <circle
                cx="100" cy="100" r="85"
                fill="none" stroke="#F1F5F9" strokeWidth="6"
              />
              <circle
                cx="100" cy="100" r="85"
                fill="none"
                stroke={MODE_CONFIG[focusMode].color}
                strokeWidth="6"
                strokeLinecap="round"
                strokeDasharray={2 * Math.PI * 85}
                strokeDashoffset={2 * Math.PI * 85 * (1 - progress / 100)}
                className="transition-all duration-1000 ease-linear"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-5xl font-bold text-[#0F172A] tabular-nums tracking-wider">
                {timerDisplay}
              </span>
              <span className="text-sm text-[#64748B] mt-1">
                {MODE_CONFIG[focusMode].label}
              </span>
            </div>
          </div>

          {/* Controls */}
          <div className="flex gap-3 mt-2">
            {(focusStatus === "idle" || focusStatus === "completed") && (
              <Button size="lg" className="w-14 h-14 rounded-full p-0" onClick={handleStart}>
                <Play className="w-6 h-6 ml-0.5" />
              </Button>
            )}
            {isActive && (
              <Button size="lg" className="w-14 h-14 rounded-full p-0" variant="secondary" onClick={handlePause}>
                <Pause className="w-6 h-6" />
              </Button>
            )}
            {focusStatus === "paused" && (
              <>
                <Button size="lg" className="w-14 h-14 rounded-full p-0" onClick={handleResume}>
                  <Play className="w-6 h-6 ml-0.5" />
                </Button>
                <Button size="lg" className="w-14 h-14 rounded-full p-0" variant="secondary" onClick={handleStop}>
                  <Square className="w-5 h-5" />
                </Button>
              </>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Tomato Count */}
      <div className="flex justify-center items-center gap-2 mb-6">
        <span className="text-sm text-[#64748B]">今日番茄</span>
        <div className="flex gap-1">
          {Array.from({ length: tomatoCount }).map((_, i) => (
            <span key={i} className="text-lg">🍅</span>
          ))}
          {tomatoCount === 0 && <span className="text-[#94A3B8] text-sm">暂无</span>}
        </div>
      </div>

      {/* Session History */}
      {sessionHistory.length > 0 && (
        <Card className="mx-auto w-full max-w-sm">
          <CardContent className="p-4">
            <h3 className="text-sm font-semibold text-[#0F172A] mb-2">本次记录</h3>
            <div className="space-y-1.5">
              {sessionHistory.map((s, i) => (
                <div key={i} className="flex items-center justify-between text-xs text-[#64748B]">
                  <span>
                    {MODE_CONFIG[s.mode].icon} {MODE_CONFIG[s.mode].label} · {s.duration}分钟
                  </span>
                  <span>{new Date(s.completedAt).toLocaleTimeString("zh-CN")}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Summary Panel */}
      {showSummary && (
        <Card className="mx-auto w-full max-w-sm mt-4 bg-gradient-to-r from-[#4F8EF7]/5 to-[#5FD3B3]/5 border-[#4F8EF7]/20">
          <CardContent className="p-6 text-center">
            <p className="text-lg font-semibold text-[#0F172A] mb-1">🎉 专注完成！</p>
            <p className="text-sm text-[#64748B] mb-3">
              本次专注 {sessionHistory.filter((s) => s.mode === "focus").length} 个番茄
            </p>
            <div className="flex gap-2 justify-center">
              <Button size="sm" onClick={handleStart}>
                继续专注
              </Button>
              <Button size="sm" variant="secondary" onClick={handleStop}>
                <RotateCcw className="w-3.5 h-3.5 mr-1" />
                重置
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
