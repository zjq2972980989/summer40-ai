"use client"

import { useRouter } from "next/navigation"
import { Sparkles, Calendar, ChevronRight } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Progress, ProgressCircle } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { useAppStore } from "@/lib/stores/store"

const emojis = [
  { mood: "happy" as const, emoji: "😊", label: "开心" },
  { mood: "neutral" as const, emoji: "😐", label: "一般" },
  { mood: "sad" as const, emoji: "😭", label: "难过" },
]

function getGreeting(): string {
  const h = new Date().getHours()
  if (h < 12) return "早上好"
  if (h < 18) return "下午好"
  return "晚上好"
}

function formatDate(): string {
  const d = new Date()
  const weekdays = ["日", "一", "二", "三", "四", "五", "六"]
  return `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日 星期${weekdays[d.getDay()]}`
}

function daysUntilSummerEnd(): number {
  const end = new Date(2026, 7, 24) // Aug 24, 2026
  const diff = end.getTime() - Date.now()
  return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)))
}

const taskIcons: Record<string, string> = {
  "派绅健身": "🏋",
  "教资科一": "📚",
  "Office": "💻",
  "Python": "🐍",
}

export default function DashboardPage() {
  const router = useRouter()
  const { dayInfo, tasks, todayMood, setTodayMood } = useAppStore()

  const greeting = getGreeting()
  const dateStr = formatDate()
  const summerDaysLeft = daysUntilSummerEnd()

  return (
    <div className="min-h-screen bg-[#F8FAFC] px-5 py-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#4F8EF7] to-[#5FD3B3] flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-white" />
          </div>
          <span className="text-lg font-bold text-[#0F172A]">Summer40</span>
        </div>
        <div className="flex items-center gap-1 text-sm text-[#64748B]">
          <Calendar className="w-4 h-4" />
          <span>{dateStr}</span>
        </div>
      </div>

      {/* Greeting */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-[#0F172A]">
          {greeting}，钟佳琪 🌸
        </h2>
      </div>

      {/* Day + Countdown */}
      <div className="flex gap-3 mb-6">
        <Card className="flex-1">
          <CardContent className="p-4">
            <p className="text-xs text-[#64748B] mb-1">Day</p>
            <p className="text-2xl font-bold text-[#4F8EF7]">{dayInfo.dayNumber}</p>
          </CardContent>
        </Card>
        <Card className="flex-1">
          <CardContent className="p-4">
            <p className="text-xs text-[#64748B] mb-1">暑假倒计时</p>
            <p className="text-2xl font-bold text-[#5FD3B3]">{summerDaysLeft}天</p>
          </CardContent>
        </Card>
      </div>

      {/* Progress Ring */}
      <Card className="mb-6">
        <CardContent className="p-6 flex flex-col items-center">
          <ProgressCircle value={dayInfo.completionRate} size={100} strokeWidth={6} />
          <p className="text-sm text-[#64748B] mt-3">今日完成率</p>
        </CardContent>
      </Card>

      {/* Today Tasks */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-semibold text-[#0F172A]">━━ 今日任务 ━━</h3>
          <button
            onClick={() => router.push("/plan")}
            className="text-xs text-[#4F8EF7] flex items-center gap-0.5"
          >
            查看全部 <ChevronRight className="w-3 h-3" />
          </button>
        </div>

        <div className="space-y-2">
          {tasks.length === 0 ? (
            <Card className="bg-[#F1F5F9] border-dashed border-[#CBD5E1]">
              <CardContent className="p-4 text-center text-sm text-[#94A3B8]">
                今天还没有任务，去计划页添加吧 ✨
              </CardContent>
            </Card>
          ) : (
            tasks.slice(0, 5).map((task) => (
              <Card
                key={task.id}
                className="cursor-pointer hover:shadow-md transition-shadow"
                onClick={() => router.push("/plan")}
              >
                <CardContent className="p-4 flex items-center gap-3">
                  <span className="text-lg">{taskIcons[task.title] || "📌"}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-[#334155] truncate">
                      {task.title}
                    </p>
                    {task.time && (
                      <p className="text-xs text-[#94A3B8]">{task.time}</p>
                    )}
                  </div>
                  {task.status === "completed" ? (
                    <Badge variant="success">已完成</Badge>
                  ) : (
                    <Badge variant="outline">{task.time || "待办"}</Badge>
                  )}
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </div>

      {/* Mood Feedback */}
      <div className="mb-8">
        <h3 className="text-sm font-semibold text-[#0F172A] mb-3">今日反馈</h3>
        <div className="flex gap-4 justify-center">
          {emojis.map((item) => (
            <button
              key={item.mood}
              type="button"
              onClick={() => setTodayMood({ date: new Date().toISOString().split("T")[0] ?? "", mood: item.mood })}
              className={`flex flex-col items-center gap-1 px-5 py-3 rounded-xl transition-all ${
                todayMood?.mood === item.mood
                  ? "bg-[#4F8EF7]/10 border-2 border-[#4F8EF7] scale-110"
                  : "bg-white border-2 border-[#E2E8F0] hover:border-[#CBD5E1]"
              }`}
            >
              <span className="text-2xl">{item.emoji}</span>
              <span className="text-xs text-[#64748B]">{item.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
