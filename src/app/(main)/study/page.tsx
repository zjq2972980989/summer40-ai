"use client"

import { useState } from "react"
import { BookOpen, ChevronRight, ExternalLink, Sparkles } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { useAppStore } from "@/lib/stores/store"
import type { Subject, Task } from "@/components/types"

const subjectIcons: Record<string, string> = {
  "教资科一": "📚",
  "教资科二": "📖",
  "Office": "💻",
  "Python": "🐍",
}

const subjectColors: Record<string, string> = {
  "教资科一": "#4F8EF7",
  "教资科二": "#8B5CF6",
  "Office": "#F59E0B",
  "Python": "#5FD3B3",
}

const resourceMap: Record<string, { label: string; url: string }> = {
  "教资科一": { label: "打开粉笔", url: "https://www.fenbi.com" },
  "教资科二": { label: "打开粉笔", url: "https://www.fenbi.com" },
  "Office": { label: "去B站学习", url: "https://www.bilibili.com" },
  "Python": { label: "去B站学习", url: "https://www.bilibili.com" },
}

function SubjectCard({
  subject,
  tasks,
  onSelect,
}: {
  subject: Subject
  tasks: Task[]
  onSelect: () => void
}) {
  const subjectTasks = tasks.filter((t) => t.study?.courseName === subject.name)
  const todayTasks = subjectTasks.filter((t) => t.status !== "completed")
  const completedTasks = subjectTasks.filter((t) => t.status === "completed")
  const resource = resourceMap[subject.name]

  return (
    <Card
      className="cursor-pointer hover:shadow-md transition-all active:scale-[0.98]"
      onClick={onSelect}
    >
      <CardContent className="p-4">
        <div className="flex items-center gap-3 mb-3">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center text-lg"
            style={{ backgroundColor: `${subjectColors[subject.name] || "#4F8EF7"}15` }}
          >
            {subjectIcons[subject.name] || "📖"}
          </div>
          <div className="flex-1">
            <p className="text-sm font-semibold text-[#0F172A]">{subject.name}</p>
            <p className="text-xs text-[#64748B]">
              {completedTasks.length}/{subjectTasks.length} 任务已完成
            </p>
          </div>
          <ChevronRight className="w-4 h-4 text-[#94A3B8]" />
        </div>

        <Progress value={subject.progress} className="h-2" />
        <div className="flex items-center justify-between mt-1.5">
          <span className="text-xs text-[#64748B]">{subject.progress}%</span>
          <div className="flex gap-1">
            {todayTasks.length > 0 && (
              <Badge variant="warning" className="text-[10px]">
                {todayTasks.length}个待办
              </Badge>
            )}
          </div>
        </div>

        {/* Today tasks preview */}
        {todayTasks.length > 0 && (
          <div className="mt-2 pt-2 border-t border-[#F1F5F9] space-y-1">
            {todayTasks.slice(0, 2).map((task) => (
              <div key={task.id} className="flex items-center justify-between text-xs">
                <span className="text-[#64748B] truncate">{task.title}</span>
                {task.time && <span className="text-[#94A3B8] shrink-0">{task.time}</span>}
              </div>
            ))}
            {todayTasks.length > 2 && (
              <p className="text-xs text-[#94A3B8]">+{todayTasks.length - 2} 更多</p>
            )}
          </div>
        )}

        {/* Resource Link */}
        {resource && (
          <a
            href={resource.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs text-[#4F8EF7] mt-2 hover:underline"
            onClick={(e) => e.stopPropagation()}
          >
            {resource.label}
            <ExternalLink className="w-3 h-3" />
          </a>
        )}
      </CardContent>
    </Card>
  )
}

export default function StudyPage() {
  const { subjects, tasks } = useAppStore()
  const [selectedSubject, setSelectedSubject] = useState<Subject | null>(null)

  if (selectedSubject) {
    const subjectTasks = tasks.filter(
      (t) => t.study?.courseName === selectedSubject.name
    )
    const resource = resourceMap[selectedSubject.name]

    return (
      <div className="min-h-screen bg-[#F8FAFC] px-5 py-6">
        <button
          type="button"
          onClick={() => setSelectedSubject(null)}
          className="text-sm text-[#4F8EF7] mb-4 flex items-center gap-1"
        >
          ← 返回
        </button>

        <div className="flex items-center gap-3 mb-6">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center text-lg"
            style={{ backgroundColor: `${subjectColors[selectedSubject.name] || "#4F8EF7"}15` }}
          >
            {subjectIcons[selectedSubject.name] || "📖"}
          </div>
          <div>
            <h1 className="text-xl font-bold text-[#0F172A]">{selectedSubject.name}</h1>
            <p className="text-xs text-[#64748B]">进度 {selectedSubject.progress}%</p>
          </div>
        </div>

        <Progress value={selectedSubject.progress} className="h-2.5 mb-6" />

        {resource && (
          <a
            href={resource.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm text-[#4F8EF7] mb-4 hover:underline"
          >
            <ExternalLink className="w-4 h-4" />
            {resource.label}
          </a>
        )}

        <h3 className="text-sm font-semibold text-[#0F172A] mb-3">今日任务</h3>
        {subjectTasks.length === 0 ? (
          <p className="text-sm text-[#94A3B8]">暂无任务</p>
        ) : (
          <div className="space-y-2">
            {subjectTasks.map((task) => (
              <Card key={task.id}>
                <CardContent className="p-4 flex items-center gap-3">
                  <span className="text-lg">{subjectIcons[selectedSubject.name] || "📖"}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-[#334155]">{task.title}</p>
                    {task.study?.chapter && (
                      <p className="text-xs text-[#64748B]">{task.study.chapter}</p>
                    )}
                  </div>
                  <Badge
                    variant={task.status === "completed" ? "success" : "outline"}
                  >
                    {task.status === "completed" ? "已完成" : "待完成"}
                  </Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] px-5 py-6">
      <div className="flex items-center gap-2 mb-6">
        <BookOpen className="w-5 h-5 text-[#4F8EF7]" />
        <h1 className="text-xl font-bold text-[#0F172A]">学习</h1>
      </div>

      {subjects.length === 0 ? (
        <div className="text-center py-16">
          <Sparkles className="w-10 h-10 text-[#CBD5E1] mx-auto mb-3" />
          <p className="text-sm text-[#94A3B8]">还没有学习科目</p>
          <p className="text-xs text-[#CBD5E1] mt-1">AI 正在为你生成学习计划</p>
        </div>
      ) : (
        <div className="space-y-3">
          {subjects.map((subject) => (
            <SubjectCard
              key={subject.id}
              subject={subject}
              tasks={tasks}
              onSelect={() => setSelectedSubject(subject)}
            />
          ))}
        </div>
      )}
    </div>
  )
}
