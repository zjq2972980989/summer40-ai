"use client"

import { useState } from "react"
import { Settings, Sun, Moon, Bell, BellOff, Info, LogOut, Target, Timer, Dumbbell } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useAppStore } from "@/lib/stores/store"

function SettingRow({
  icon,
  label,
  description,
  children,
}: {
  icon: React.ReactNode
  label: string
  description?: string
  children: React.ReactNode
}) {
  return (
    <div className="flex items-center justify-between py-3">
      <div className="flex items-center gap-3 flex-1 min-w-0">
        <div className="w-8 h-8 rounded-lg bg-[#F1F5F9] flex items-center justify-center shrink-0">
          {icon}
        </div>
        <div className="min-w-0">
          <p className="text-sm font-medium text-[#334155]">{label}</p>
          {description && (
            <p className="text-xs text-[#94A3B8] truncate">{description}</p>
          )}
        </div>
      </div>
      <div className="shrink-0 ml-3">{children}</div>
    </div>
  )
}

function ToggleSwitch({
  checked,
  onChange,
}: {
  checked: boolean
  onChange: (v: boolean) => void
}) {
  return (
    <button
      type="button"
      onClick={() => onChange(!checked)}
      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
        checked ? "bg-[#4F8EF7]" : "bg-[#CBD5E1]"
      }`}
    >
      <span
        className={`inline-block h-5 w-5 rounded-full bg-white shadow-sm transform transition-transform ${
          checked ? "translate-x-[22px]" : "translate-x-[2px]"
        }`}
      />
    </button>
  )
}

function SliderInput({
  value,
  min,
  max,
  step = 1,
  unit,
  onChange,
}: {
  value: number
  min: number
  max: number
  step?: number
  unit: string
  onChange: (v: number) => void
}) {
  return (
    <div className="flex items-center gap-2">
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-24 h-1.5 rounded-full appearance-none bg-[#E2E8F0] [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-[#4F8EF7] [&::-webkit-slider-thumb]:shadow-sm"
      />
      <span className="text-xs text-[#4F8EF7] font-medium w-12 text-right tabular-nums">
        {value}{unit}
      </span>
    </div>
  )
}

export default function SettingsPage() {
  const { settings, updateSettings } = useAppStore()
  const [showAbout, setShowAbout] = useState(false)

  return (
    <div className="min-h-screen bg-[#F8FAFC] px-5 py-6">
      <div className="flex items-center gap-2 mb-6">
        <Settings className="w-5 h-5 text-[#64748B]" />
        <h1 className="text-xl font-bold text-[#0F172A]">设置</h1>
      </div>

      {/* Daily Goals */}
      <Card className="mb-4">
        <CardContent className="p-4">
          <h3 className="text-sm font-semibold text-[#0F172A] mb-1">每日目标</h3>
          <p className="text-xs text-[#64748B] mb-3">设定你的每日学习与健身目标</p>

          <div className="divide-y divide-[#F1F5F9]">
            <SettingRow
              icon={<Target className="w-4 h-4 text-[#4F8EF7]" />}
              label="学习时长"
              description="每日目标"
            >
              <SliderInput
                value={settings.studyGoalHours}
                min={1}
                max={12}
                unit="h"
                onChange={(v) => updateSettings({ studyGoalHours: v })}
              />
            </SettingRow>

            <SettingRow
              icon={<Dumbbell className="w-4 h-4 text-[#5FD3B3]" />}
              label="健身时长"
              description="每日目标"
            >
              <SliderInput
                value={settings.fitnessGoalMinutes}
                min={15}
                max={120}
                step={5}
                unit="min"
                onChange={(v) => updateSettings({ fitnessGoalMinutes: v })}
              />
            </SettingRow>

            <SettingRow
              icon={<Timer className="w-4 h-4 text-[#8B5CF6]" />}
              label="专注时长"
              description="番茄钟时长"
            >
              <SliderInput
                value={settings.focusDuration}
                min={15}
                max={60}
                step={5}
                unit="min"
                onChange={(v) => updateSettings({ focusDuration: v })}
              />
            </SettingRow>
          </div>
        </CardContent>
      </Card>

      {/* Preferences */}
      <Card className="mb-4">
        <CardContent className="p-4">
          <h3 className="text-sm font-semibold text-[#0F172A] mb-1">偏好</h3>

          <div className="divide-y divide-[#F1F5F9]">
            <SettingRow
              icon={settings.darkMode ? <Moon className="w-4 h-4 text-[#334155]" /> : <Sun className="w-4 h-4 text-[#F59E0B]" />}
              label={settings.darkMode ? "深色模式" : "浅色模式"}
              description="切换界面主题"
            >
              <ToggleSwitch
                checked={settings.darkMode}
                onChange={(v) => updateSettings({ darkMode: v })}
              />
            </SettingRow>

            <SettingRow
              icon={settings.notificationsEnabled ? <Bell className="w-4 h-4 text-[#4F8EF7]" /> : <BellOff className="w-4 h-4 text-[#94A3B8]" />}
              label="通知提醒"
              description="任务提醒与每日总结"
            >
              <ToggleSwitch
                checked={settings.notificationsEnabled}
                onChange={(v) => updateSettings({ notificationsEnabled: v })}
              />
            </SettingRow>
          </div>
        </CardContent>
      </Card>

      {/* About */}
      <Card className="mb-6">
        <CardContent className="p-4">
          <button
            type="button"
            onClick={() => setShowAbout(!showAbout)}
            className="w-full"
          >
            <SettingRow
              icon={<Info className="w-4 h-4 text-[#64748B]" />}
              label="关于 Summer40"
              description="版本与信息"
            >
              <span className="text-xs text-[#94A3B8]">v0.1.0</span>
            </SettingRow>
          </button>

          {showAbout && (
            <div className="mt-2 pt-3 border-t border-[#F1F5F9] space-y-2">
              <p className="text-xs text-[#64748B]">
                Summer40 是你的 AI 暑假成长助手，帮助你规划每日学习、健身、饮食，陪你度过充实的40天暑假。
              </p>
              <div className="text-xs text-[#94A3B8] space-y-0.5">
                <p>Built with Next.js + React</p>
                <p>Design: Apple HIG Inspired</p>
                <p>© 2026 Summer40</p>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Logout */}
      <Button
        variant="destructive"
        className="w-full h-11"
        onClick={() => {
          const { useAppStore: store } = require("@/lib/stores/store")
          store.getState().setLoggedIn(false)
          store.getState().setUser(null)
        }}
      >
        <LogOut className="w-4 h-4 mr-2" />
        退出登录
      </Button>
    </div>
  )
}
