"use client"

import { useState } from "react"
import { BarChart2, TrendingUp, Activity, Weight, Flame, Calendar } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useAppStore } from "@/lib/stores/store"

// Simple heatmap data generator
function generateHeatmapData() {
  const days: { date: string; count: number; level: number }[] = []
  const today = new Date()
  for (let i = 60; i >= 0; i--) {
    const d = new Date(today)
    d.setDate(d.getDate() - i)
    const count = Math.floor(Math.random() * 5)
    days.push({
      date: d.toISOString().split("T")[0] ?? "",
      count,
      level: count === 0 ? 0 : Math.min(count, 4),
    })
  }
  return days
}

const levelColors = [
  "bg-[#F1F5F9]",
  "bg-[#4F8EF7]/20",
  "bg-[#4F8EF7]/40",
  "bg-[#4F8EF7]/60",
  "bg-[#4F8EF7]",
]

function CalendarHeatmap() {
  const [data] = useState(generateHeatmapData)
  const weeks: typeof data[] = []
  for (let i = 0; i < data.length; i += 7) {
    weeks.push(data.slice(i, i + 7))
  }

  return (
    <div className="flex gap-0.5 overflow-x-auto pb-2">
      {weeks.map((week, wi) => (
        <div key={wi} className="flex flex-col gap-0.5">
          {week.map((day) => (
            <div
              key={day.date}
              className={`w-3 h-3 rounded-sm ${levelColors[day.level] || levelColors[0]}`}
              title={`${day.date}: ${day.count}项完成`}
            />
          ))}
        </div>
      ))}
    </div>
  )
}

function StatCard({
  icon,
  label,
  value,
  trend,
  color,
}: {
  icon: React.ReactNode
  label: string
  value: string
  trend?: string
  color: string
}) {
  return (
    <Card>
      <CardContent className="p-4">
        <div className="flex items-center justify-between mb-2">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{ backgroundColor: `${color}15` }}
          >
            {icon}
          </div>
          {trend && (
            <Badge variant="success" className="text-[10px]">
              +{trend}
            </Badge>
          )}
        </div>
        <p className="text-2xl font-bold text-[#0F172A]">{value}</p>
        <p className="text-xs text-[#64748B] mt-0.5">{label}</p>
      </CardContent>
    </Card>
  )
}

function ProgressBar({
  label,
  value,
  color,
  icon,
}: {
  label: string
  value: number
  color: string
  icon: string
}) {
  return (
    <div className="flex items-center gap-3">
      <span className="text-lg w-6 text-center">{icon}</span>
      <div className="flex-1">
        <div className="flex items-center justify-between mb-1">
          <span className="text-xs text-[#334155] font-medium">{label}</span>
          <span className="text-xs text-[#64748B]">{value}%</span>
        </div>
        <div className="h-2 rounded-full bg-[#F1F5F9] overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-500"
            style={{ width: `${value}%`, backgroundColor: color }}
          />
        </div>
      </div>
    </div>
  )
}

export default function StatsPage() {
  const { subjects } = useAppStore()
  const streak = 5

  return (
    <div className="min-h-screen bg-[#F8FAFC] px-5 py-6">
      <div className="flex items-center gap-2 mb-6">
        <BarChart2 className="w-5 h-5 text-[#4F8EF7]" />
        <h1 className="text-xl font-bold text-[#0F172A]">统计</h1>
      </div>

      {/* Streak */}
      <Card className="mb-4 bg-gradient-to-r from-[#F59E0B]/10 to-[#F59E0B]/5 border-[#F59E0B]/20">
        <CardContent className="p-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Flame className="w-5 h-5 text-[#F59E0B]" />
            <div>
              <p className="text-sm font-semibold text-[#0F172A]">连续打卡 {streak} 天</p>
              <p className="text-xs text-[#64748B]">继续加油！</p>
            </div>
          </div>
          <Badge variant="warning">🔥 火热</Badge>
        </CardContent>
      </Card>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        <StatCard
          icon={<TrendingUp className="w-4 h-4 text-[#4F8EF7]" />}
          label="本周学习时长"
          value="18.5h"
          trend="2.5h"
          color="#4F8EF7"
        />
        <StatCard
          icon={<Activity className="w-4 h-4 text-[#5FD3B3]" />}
          label="本周健身频次"
          value="4次"
          trend="1次"
          color="#5FD3B3"
        />
        <StatCard
          icon={<Weight className="w-4 h-4 text-[#8B5CF6]" />}
          label="当前体重"
          value="-- kg"
          color="#8B5CF6"
        />
        <StatCard
          icon={<Calendar className="w-4 h-4 text-[#F59E0B]" />}
          label="总完成天数"
          value={`${streak}天`}
          color="#F59E0B"
        />
      </div>

      {/* Heatmap */}
      <Card className="mb-6">
        <CardContent className="p-4">
          <h3 className="text-sm font-semibold text-[#0F172A] mb-3 flex items-center gap-2">
            <Calendar className="w-4 h-4 text-[#4F8EF7]" />
            近60天打卡热力图
          </h3>
          <CalendarHeatmap />
        </CardContent>
      </Card>

      {/* Subject Progress */}
      <Card className="mb-6">
        <CardContent className="p-4">
          <h3 className="text-sm font-semibold text-[#0F172A] mb-4">各科进度</h3>
          <div className="space-y-3">
            {subjects.length === 0 ? (
              <div className="text-center py-4">
                <p className="text-xs text-[#94A3B8]">暂无数据</p>
                <p className="text-[10px] text-[#CBD5E1] mt-1">添加学习科目后查看进度</p>
              </div>
            ) : (
              subjects.map((s) => (
                <ProgressBar
                  key={s.id}
                  label={s.name}
                  value={s.progress}
                  color={s.color || "#4F8EF7"}
                  icon={s.icon}
                />
              ))
            )}
          </div>
        </CardContent>
      </Card>

      {/* Trend Chart Placeholder */}
      <Card>
        <CardContent className="p-4">
          <h3 className="text-sm font-semibold text-[#0F172A] mb-3 flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-[#4F8EF7]" />
            学习时长趋势
          </h3>
          <div className="h-32 bg-[#F1F5F9] rounded-lg flex items-center justify-center">
            <div className="text-center">
              <BarChart2 className="w-6 h-6 text-[#CBD5E1] mx-auto mb-1" />
              <p className="text-xs text-[#94A3B8]">图表区域 (接入数据后显示)</p>
              <p className="text-[10px] text-[#CBD5E1]">将使用 Recharts 渲染</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
