"use client"

import { useState } from "react"
import { Dumbbell, ChevronDown, ChevronUp, CheckCircle, Circle, Flame } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { useAppStore } from "@/lib/stores/store"
import type { Exercise } from "@/components/types"

const exerciseImages: Record<string, string> = {
  "卧推": "🏋️",
  "深蹲": "🦵",
  "硬拉": "💪",
  "划船": "🚣",
  "推举": "🏋️",
  "弯举": "💪",
  "引体向上": "💪",
  "跑步": "🏃",
  "拉伸": "🧘",
}

function ExerciseItem({
  exercise,
  index,
}: {
  exercise: Exercise
  index: number
}) {
  const [expanded, setExpanded] = useState(false)
  const { toggleExercise, updateExerciseSet } = useAppStore()

  const icon = exerciseImages[exercise.name] || "🏋️"

  return (
    <Card className={exercise.completed ? "opacity-60" : ""}>
      <CardContent className="p-4">
        <div className="flex items-center gap-3">
          <button type="button" onClick={() => toggleExercise(exercise.id)}>
            {exercise.completed ? (
              <CheckCircle className="w-5 h-5 text-[#5FD3B3]" />
            ) : (
              <Circle className="w-5 h-5 text-[#CBD5E1]" />
            )}
          </button>

          <div className="w-10 h-10 rounded-xl bg-[#F1F5F9] flex items-center justify-center text-lg shrink-0">
            {icon}
          </div>

          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-[#334155]">
              {exercise.name}
            </p>
            <p className="text-xs text-[#64748B]">
              {exercise.sets}组 × {exercise.reps}次
              {exercise.weight ? ` · ${exercise.weight}kg` : ""}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setExpanded(!expanded)}
            className="text-[#94A3B8] hover:text-[#64748B]"
          >
            {expanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
        </div>

        {expanded && (
          <div className="mt-3 pt-3 border-t border-[#F1F5F9] space-y-3">
            {/* Image Placeholder */}
            {exercise.imageUrl && (
              <div className="w-full h-40 bg-[#F1F5F9] rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <span className="text-4xl">{icon}</span>
                  <p className="text-xs text-[#94A3B8] mt-2">动作示意图</p>
                </div>
              </div>
            )}

            {/* Exercise Details */}
            <div className="grid grid-cols-3 gap-2">
              <div>
                <label className="block text-xs text-[#64748B] mb-1">组数</label>
                <Input
                  type="number"
                  value={exercise.sets}
                  className="h-8 text-sm text-center"
                  readOnly
                />
              </div>
              <div>
                <label className="block text-xs text-[#64748B] mb-1">次数</label>
                <Input
                  type="number"
                  value={exercise.reps}
                  className="h-8 text-sm text-center"
                  readOnly
                />
              </div>
              <div>
                <label className="block text-xs text-[#64748B] mb-1">重量(kg)</label>
                <Input
                  type="number"
                  value={exercise.weight || ""}
                  className="h-8 text-sm text-center"
                  readOnly
                  placeholder="--"
                />
              </div>
            </div>

            {/* Current Set Tracker */}
            <div>
              <label className="block text-xs text-[#64748B] mb-1.5">
                当前组数: {exercise.currentSet}/{exercise.sets}
              </label>
              <div className="flex gap-1.5">
                {Array.from({ length: exercise.sets }).map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => updateExerciseSet(exercise.id, i + 1)}
                    className={`w-8 h-8 rounded-lg text-xs font-medium transition-all ${
                      i < exercise.currentSet
                        ? "bg-[#4F8EF7] text-white"
                        : "bg-[#F1F5F9] text-[#94A3B8]"
                    }`}
                  >
                    {i + 1}
                  </button>
                ))}
              </div>
            </div>

            {exercise.notes && (
              <p className="text-xs text-[#94A3B8] italic">💡 {exercise.notes}</p>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  )
}

export default function FitnessPage() {
  const { exercises } = useAppStore()
  const totalSets = exercises.reduce((acc, e) => acc + e.sets, 0)
  const completedExercises = exercises.filter((e) => e.completed).length

  return (
    <div className="min-h-screen bg-[#F8FAFC] px-5 py-6">
      {/* Header */}
      <div className="flex items-center gap-2 mb-6">
        <Dumbbell className="w-5 h-5 text-[#5FD3B3]" />
        <h1 className="text-xl font-bold text-[#0F172A]">今日训练</h1>
      </div>

      {/* Summary */}
      <Card className="mb-6 bg-gradient-to-r from-[#5FD3B3]/5 to-[#4F8EF7]/5">
        <CardContent className="p-4 flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-[#334155] flex items-center gap-1">
              <Flame className="w-4 h-4 text-[#F59E0B]" />
              训练第 {1} 天
            </p>
            <p className="text-xs text-[#64748B] mt-1">
              {completedExercises}/{exercises.length} 个动作 · 共 {totalSets} 组
            </p>
          </div>
          <Badge variant="success" className="text-xs">
            进行中
          </Badge>
        </CardContent>
      </Card>

      {/* Exercises */}
      {exercises.length === 0 ? (
        <div className="text-center py-16">
          <Dumbbell className="w-10 h-10 text-[#CBD5E1] mx-auto mb-3" />
          <p className="text-sm text-[#94A3B8]">今日无训练计划</p>
          <p className="text-xs text-[#CBD5E1] mt-1">去计划页查看或让 AI 安排训练</p>
        </div>
      ) : (
        <div className="space-y-2 mb-6">
          {exercises.map((exercise, index) => (
            <ExerciseItem
              key={exercise.id}
              exercise={exercise}
              index={index}
            />
          ))}
        </div>
      )}

      {/* Complete Button */}
      {exercises.length > 0 && (
        <Button
          className="w-full h-12 text-base"
          disabled={completedExercises < exercises.length}
        >
          {completedExercises === exercises.length
            ? "🎉 训练完成！"
            : `完成训练 (${completedExercises}/${exercises.length})`}
        </Button>
      )}
    </div>
  )
}
