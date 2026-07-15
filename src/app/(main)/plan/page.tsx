"use client"

import { useState } from "react"
import { ChevronDown, ChevronUp, CheckCircle, Circle, ExternalLink, Sparkles, RefreshCw } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useAppStore } from "@/lib/stores/store"
import type { Task } from "@/components/types"

const resourceLabels: Record<string, { label: string; icon: string }> = {
  bilibili: { label: "去B站", icon: "📺" },
  fenbi: { label: "打开粉笔", icon: "📝" },
}

function TaskCard({ task }: { task: Task }) {
  const [expanded, setExpanded] = useState(false)
  const { updateTaskStatus } = useAppStore()
  const isCompleted = task.status === "completed"

  return (
    <Card className={`transition-all ${isCompleted ? "opacity-60" : ""}`}>
      <CardContent className="p-4">
        {/* Header */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() =>
              updateTaskStatus(task.id, isCompleted ? "pending" : "completed")
            }
          >
            {isCompleted ? (
              <CheckCircle className="w-5 h-5 text-[#5FD3B3]" />
            ) : (
              <Circle className="w-5 h-5 text-[#CBD5E1]" />
            )}
          </button>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <p
                className={`text-sm font-medium ${
                  isCompleted ? "line-through text-[#94A3B8]" : "text-[#334155]"
                }`}
              >
                {task.title}
              </p>
              <Badge
                variant={
                  task.priority === "high"
                    ? "destructive"
                    : task.priority === "medium"
                      ? "warning"
                      : "secondary"
                }
                className="text-[10px]"
              >
                {task.priority === "high" ? "高" : task.priority === "medium" ? "中" : "低"}
              </Badge>
            </div>
            {task.time && (
              <p className="text-xs text-[#94A3B8] mt-0.5">{task.time}</p>
            )}
          </div>
          <button
            type="button"
            onClick={() => setExpanded(!expanded)}
            className="text-[#94A3B8] hover:text-[#64748B]"
          >
            {expanded ? (
              <ChevronUp className="w-4 h-4" />
            ) : (
              <ChevronDown className="w-4 h-4" />
            )}
          </button>
        </div>

        {/* Expanded Detail */}
        {expanded && (
          <div className="mt-3 pt-3 border-t border-[#F1F5F9] space-y-3">
            {task.type === "study" && task.study && (
              <div>
                <p className="text-xs text-[#64748B] mb-1">
                  {task.study.courseName} · {task.study.chapter}
                </p>
                {task.study.resourceUrl && (
                  <a
                    href={task.study.resourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-[#4F8EF7] hover:underline"
                  >
                    {resourceLabels[task.study.resourceType ?? ""]?.icon || "🔗"}
                    {resourceLabels[task.study.resourceType ?? ""]?.label || "打开资源"}
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
            )}

            {task.type === "fitness" && task.fitness && (
              <div className="space-y-2">
                {task.fitness.imageUrl && (
                  <div className="w-full h-32 bg-[#F1F5F9] rounded-lg flex items-center justify-center text-[#94A3B8] text-xs">
                    {task.fitness.imageUrl ? "🏋️ 动作示意图" : "暂无图片"}
                  </div>
                )}
                <div className="flex gap-4 text-xs text-[#64748B]">
                  <span>组数: {task.fitness.sets}</span>
                  <span>次数: {task.fitness.reps}</span>
                  {task.fitness.weight && <span>重量: {task.fitness.weight}kg</span>}
                </div>
                {task.fitness.description && (
                  <p className="text-xs text-[#64748B]">{task.fitness.description}</p>
                )}
              </div>
            )}

            {task.type === "general" && (
              <p className="text-xs text-[#64748B]">
                预估 {task.estimatedDuration} 分钟
              </p>
            )}

            <Button
              size="sm"
              variant={isCompleted ? "secondary" : "default"}
              className="w-full mt-1"
              onClick={() =>
                updateTaskStatus(task.id, isCompleted ? "pending" : "completed")
              }
            >
              {isCompleted ? "取消打卡" : "完成打卡 ✓"}
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

export default function PlanPage() {
  const [isPlanning, setIsPlanning] = React.useState(false);

  const handleReplan = React.useCallback(async () => {
    setIsPlanning(true);
    // Simulate AI planning delay
    await new Promise(function(r) { setTimeout(r, 1200); });
    // Generate sample plan (in production this calls OpenAI API)
    var plan = [
      { time: "09:00", task: "去派绅健身 - 臀腿训练" },
      { time: "13:30", task: "教资科二 - Coco 第一章" },
      { time: "15:00", task: "粉笔刷题 - 职业理念 30题" },
      { time: "16:30", task: "Python - 函数与模块" },
      { time: "19:00", task: "Office - 未来教育真题2" },
      { time: "21:00", task: "今日总结与复盘" }
    ];
    var msg = "今日计划已重新生成！\n";
    for (var i = 0; i < plan.length; i++) {
      msg += "\n" + plan[i].time + " " + plan[i].task;
    }
    alert(msg);
    setIsPlanning(false);
  }, []);
  const { tasks } = useAppStore()

  const morningTasks = tasks.filter(
    (t) => t.time && parseInt(t.time.split(":")[0] ?? "0") < 12
  )
  const afternoonTasks = tasks.filter(
    (t) =>
      t.time &&
      parseInt(t.time.split(":")[0] ?? "0") >= 12 &&
      parseInt(t.time.split(":")[0] ?? "0") < 18
  )
  const eveningTasks = tasks.filter(
    (t) => t.time && parseInt(t.time.split(":")[0] ?? "0") >= 18
  )
  const noTimeTasks = tasks.filter((t) => !t.time)

  const sections = [
    { label: "☀️ 上午", tasks: morningTasks },
    { label: "🌤️ 下午", tasks: afternoonTasks },
    { label: "🌙 晚上", tasks: eveningTasks },
    { label: "📋 其他", tasks: noTimeTasks },
  ].filter((s) => s.tasks.length > 0)

  return (
    <div className="min-h-screen bg-[#F8FAFC] px-5 py-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold text-[#0F172A]">今日计划</h1>
          <p className="text-xs text-[#64748B] mt-0.5">
            {new Date().toLocaleDateString("zh-CN")}
          </p>
        </div>
        <Button variant="secondary" size="sm" className="gap-1.5" onClick={handleReplan}>
          <RefreshCw className={"w-3.5 h-3.5" + (isPlanning ? " animate-spin" : "")} />
          AI 重新排课
        </Button>
      </div>

      {/* AI Summary Card */}
      <Card className="mb-6 bg-gradient-to-r from-[#4F8EF7]/5 to-[#5FD3B3]/5 border-[#4F8EF7]/20">
        <CardContent className="p-4 flex items-start gap-3">
          <Sparkles className="w-5 h-5 text-[#4F8EF7] shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-[#334155]">AI 建议</p>
            <p className="text-xs text-[#64748B] mt-1">
              今天精力充沛，建议先完成高优先级的教资学习任务，下午再去健身效果更好 💪
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Timeline */}
      {sections.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-[#94A3B8] text-sm">今天还没有任务</p>
          <p className="text-xs text-[#CBD5E1] mt-1">点击右上角 AI 重新排课生成今日计划</p>
        </div>
      ) : (
        <div className="relative space-y-6">
          {sections.map((section) => (
            <div key={section.label}>
              <h3 className="text-sm font-semibold text-[#0F172A] mb-3 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#4F8EF7]" />
                {section.label}
              </h3>
              <div className="space-y-2 ml-4 border-l-2 border-[#E2E8F0] pl-4">
                {section.tasks.map((task) => (
                  <TaskCard key={task.id} task={task} />
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
