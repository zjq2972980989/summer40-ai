"use client"

import { useState } from "react"
import { Apple, Plus, Droplets, Sparkles, Utensils } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { useAppStore } from "@/lib/stores/store"
import { v4 as uuidv4 } from "uuid"

const MEAL_TYPES = [
  { key: "breakfast" as const, label: "早餐", icon: "🌅", time: "07:00-09:00" },
  { key: "lunch" as const, label: "午餐", icon: "☀️", time: "11:30-13:00" },
  { key: "dinner" as const, label: "晚餐", icon: "🌙", time: "17:30-19:00" },
  { key: "snack" as const, label: "加餐", icon: "🍪", time: "随时" },
]

const WATER_OPTIONS = [100, 200, 300, 500]

function MealCard({
  type,
  meal,
  onAddFood,
  onUpdateNotes,
}: {
  type: (typeof MEAL_TYPES)[number]
  meal?: { id: string; foods: { name: string; amount: string }[]; notes: string }
  onAddFood: () => void
  onUpdateNotes: (notes: string) => void
}) {
  return (
    <Card>
      <CardContent className="p-4">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <span className="text-lg">{type.icon}</span>
            <div>
              <p className="text-sm font-medium text-[#334155]">{type.label}</p>
              <p className="text-[10px] text-[#94A3B8]">{type.time}</p>
            </div>
          </div>
          <Badge variant="outline" className="text-[10px]">
            {meal ? `${meal.foods.length}种食物` : "未记录"}
          </Badge>
        </div>

        {meal && meal.foods.length > 0 && (
          <div className="mt-2 space-y-1">
            {meal.foods.map((food, i) => (
              <div
                key={i}
                className="flex items-center justify-between text-xs text-[#64748B] bg-[#F8FAFC] rounded-lg px-3 py-1.5"
              >
                <span>{food.name}</span>
                <span className="text-[#94A3B8]">{food.amount}</span>
              </div>
            ))}
          </div>
        )}

        <div className="mt-2 flex gap-2">
          <Button
            size="sm"
            variant="secondary"
            className="flex-1 h-8 text-xs"
            onClick={onAddFood}
          >
            <Plus className="w-3 h-3 mr-1" />
            添加食物
          </Button>
          <Input
            placeholder="备注..."
            value={meal?.notes || ""}
            onChange={(e) => onUpdateNotes(e.target.value)}
            className="flex-1 h-8 text-xs"
          />
        </div>
      </CardContent>
    </Card>
  )
}

function AddFoodDialog({
  open,
  onClose,
  onAdd,
}: {
  open: boolean
  onClose: () => void
  onAdd: (name: string, amount: string) => void
}) {
  const [name, setName] = useState("")
  const [amount, setAmount] = useState("")

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
      <Card className="w-full max-w-sm">
        <CardContent className="p-6">
          <h3 className="text-base font-semibold text-[#0F172A] mb-4">添加食物</h3>
          <div className="space-y-3">
            <div>
              <label className="block text-xs text-[#64748B] mb-1">食物名称</label>
              <Input
                placeholder="例：鸡胸肉"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-xs text-[#64748B] mb-1">份量</label>
              <Input
                placeholder="例：200g"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
              />
            </div>
            <div className="flex gap-2 pt-2">
              <Button
                variant="secondary"
                className="flex-1"
                onClick={() => {
                  setName("")
                  setAmount("")
                  onClose()
                }}
              >
                取消
              </Button>
              <Button
                className="flex-1"
                disabled={!name.trim() || !amount.trim()}
                onClick={() => {
                  onAdd(name.trim(), amount.trim())
                  setName("")
                  setAmount("")
                  onClose()
                }}
              >
                添加
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default function DietPage() {
  const { meals, waterRecords, addMeal, updateMeal, addWaterRecord } = useAppStore()
  const [addFoodFor, setAddFoodFor] = useState<string | null>(null)

  const totalWater = waterRecords.reduce((sum, r) => sum + r.amount, 0)
  const waterGoal = 2000

  const handleAddFood = (mealType: string) => (name: string, amount: string) => {
    const existing = meals.find((m) => m.type === mealType)
    if (existing) {
      updateMeal(existing.id, {
        foods: [...existing.foods, { name, amount, calories: undefined }],
      })
    } else {
      addMeal({
        id: uuidv4(),
        name: MEAL_TYPES.find((t) => t.key === mealType)?.label || mealType,
        type: mealType as "breakfast" | "lunch" | "dinner" | "snack",
        foods: [{ name, amount, calories: undefined }],
        notes: "",
        time: new Date().toLocaleTimeString("zh-CN"),
      })
    }
    setAddFoodFor(null)
  }

  const handleUpdateNotes = (mealType: string) => (notes: string) => {
    const existing = meals.find((m) => m.type === mealType)
    if (existing) {
      updateMeal(existing.id, { notes })
    }
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] px-5 py-6">
      {/* Header */}
      <div className="flex items-center gap-2 mb-6">
        <Apple className="w-5 h-5 text-[#5FD3B3]" />
        <h1 className="text-xl font-bold text-[#0F172A]">饮食记录</h1>
      </div>

      {/* Water Tracking */}
      <Card className="mb-6 bg-gradient-to-r from-[#4F8EF7]/5 to-[#4F8EF7]/10">
        <CardContent className="p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Droplets className="w-5 h-5 text-[#4F8EF7]" />
              <span className="text-sm font-medium text-[#334155]">喝水追踪</span>
            </div>
            <span className="text-xs text-[#64748B]">
              {totalWater}ml / {waterGoal}ml
            </span>
          </div>

          <div className="h-2 rounded-full bg-[#E2E8F0] mb-3 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#4F8EF7] to-[#5FD3B3] transition-all"
              style={{ width: `${Math.min((totalWater / waterGoal) * 100, 100)}%` }}
            />
          </div>

          <div className="flex gap-2">
            {WATER_OPTIONS.map((ml) => (
              <button
                key={ml}
                type="button"
                onClick={() =>
                  addWaterRecord({
                    id: uuidv4(),
                    amount: ml,
                    time: new Date().toISOString(),
                  })
                }
                className="flex-1 py-2 rounded-lg bg-white border border-[#E2E8F0] text-xs text-[#64748B] hover:border-[#4F8EF7] hover:text-[#4F8EF7] transition-colors"
              >
                +{ml}ml
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* AI Diet Advice */}
      <Card className="mb-6 bg-gradient-to-r from-[#5FD3B3]/5 to-[#4F8EF7]/5 border-[#5FD3B3]/20">
        <CardContent className="p-4 flex items-start gap-3">
          <Sparkles className="w-5 h-5 text-[#5FD3B3] shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-[#334155]">AI 饮食建议</p>
            <p className="text-xs text-[#64748B] mt-1">
              今天的训练强度较大，建议增加蛋白质摄入。午餐可以多吃些鸡胸肉和鸡蛋 🥚
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Meal Cards */}
      <div className="space-y-3">
        {MEAL_TYPES.map((type) => {
          const meal = meals.find((m) => m.type === type.key)
          return (
            <MealCard
              key={type.key}
              type={type}
              meal={meal}
              onAddFood={() => setAddFoodFor(type.key)}
              onUpdateNotes={handleUpdateNotes(type.key)}
            />
          )
        })}
      </div>

      {/* Add Food Dialog */}
      <AddFoodDialog
        open={addFoodFor !== null}
        onClose={() => setAddFoodFor(null)}
        onAdd={addFoodFor ? handleAddFood(addFoodFor) : () => {}}
      />

      {/* Summary */}
      {meals.length > 0 && (
        <Card className="mt-4">
          <CardContent className="p-4">
            <h3 className="text-sm font-semibold text-[#0F172A] mb-2 flex items-center gap-1">
              <Utensils className="w-4 h-4 text-[#64748B]" />
              今日饮食小结
            </h3>
            <p className="text-xs text-[#64748B]">
              已记录 {meals.reduce((s, m) => s + m.foods.length, 0)} 种食物，
              饮水 {totalWater}ml
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
