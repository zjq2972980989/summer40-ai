"use client"

import { useState, useRef, useEffect } from "react"
import { Sparkles, Send, Bot, User, Trash2 } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useAppStore, type ChatMessage } from "@/lib/stores/store"
import { v4 as uuidv4 } from "uuid"

const WELCOME_MESSAGE: ChatMessage = {
  id: "welcome",
  role: "assistant",
  content: "早上好呀！☀️\n\n今天是你暑假打卡的第 1 天，我来帮你规划今天的安排：\n\n1. **09:00** 去派绅健身（胸肌日）\n2. **13:30** 教资科一 · 教育法律法规\n3. **15:00** Office 真题练习\n4. **16:30** Python 函数进阶\n\n保持这个节奏，暑假结束前一定能达成目标！有什么想问的吗？😊",
  timestamp: new Date().toISOString(),
}

function TypewriterText({ content }: { content: string }) {
  const [displayed, setDisplayed] = useState("")
  const indexRef = useRef(0)

  useEffect(() => {
    indexRef.current = 0
    setDisplayed("")
    const timer = setInterval(() => {
      if (indexRef.current < content.length) {
        setDisplayed(content.slice(0, indexRef.current + 1))
        indexRef.current++
      } else {
        clearInterval(timer)
      }
    }, 20)
    return () => clearInterval(timer)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [content])

  return (
    <span className="whitespace-pre-wrap">
      {displayed}
      {displayed.length < content.length && (
        <span className="inline-block w-0.5 h-4 bg-[#4F8EF7] animate-pulse ml-0.5" />
      )}
    </span>
  )
}

// Demo AI responses when no API key
var demoResponses = [
  "今天状态不错！建议先完成最难的科目，剩下的就会轻松很多。",
  "看到你今天的进度了，继续保持这个节奏！",
  "如果觉得累，可以适当休息15分钟，效果会更好。",
  "今天的任务已经调整好了，去看看吧。",
  "根据你最近的学习数据，建议多花点时间在法律法规上。"
];

function getDemoResponse() {
  return demoResponses[Math.floor(Math.random() * demoResponses.length)];
}

export default function AIPage() {
  const { chatMessages, addChatMessage, clearChat } = useAppStore()
  const [input, setInput] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const [showWelcome, setShowWelcome] = useState(true)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (chatMessages.length === 0 && showWelcome) {
      addChatMessage(WELCOME_MESSAGE)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [showWelcome])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [chatMessages])

  const demoHandleSend = async () => {
    if (!input.trim() || isTyping) return
    setShowWelcome(false)

    const userMsg: ChatMessage = {
      id: uuidv4(),
      role: "user",
      content: input.trim(),
      timestamp: new Date().toISOString(),
    }
    addChatMessage(userMsg)
    setInput("")
    setIsTyping(true)

    // Simulate AI response
    await new Promise((r) => setTimeout(r, 1500))

    const responses = [
      "好的，我记下了！我会帮你调整后续的计划安排 📋",
      "这个问题很好！建议你先从基础概念开始理解，然后再做练习。\n\n要不要我帮你安排一个学习计划？",
      "加油！按照当前的进度，你完全可以在暑假结束前完成所有目标 💪",
      "明白了，我来看看怎么优化你的时间安排...\n\n建议把健身和学习的间隔安排长一些，这样效率更高哦！",
      "今天已经完成了 3 个任务，表现不错！剩下的任务也要加油哦 🌟",
    ]

    const aiMsg: ChatMessage = {
      id: uuidv4(),
      role: "assistant",
      content: responses[Math.floor(Math.random() * responses.length)] ?? "好的，收到！",
      timestamp: new Date().toISOString(),
    }
    addChatMessage(aiMsg)
    setIsTyping(false)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      demoHandleSend()
    }
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col">
      {/* Header */}
      <div className="px-5 py-4 flex items-center justify-between border-b border-[#E2E8F0] bg-white">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-[#4F8EF7]" />
          <h1 className="text-lg font-bold text-[#0F172A]">AI 助手</h1>
        </div>
        <button
          type="button"
          onClick={clearChat}
          className="text-[#94A3B8] hover:text-[#64748B] transition-colors"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
        {chatMessages.map((msg) => (
          <div
            key={msg.id}
            className={`flex gap-3 ${msg.role === "user" ? "flex-row-reverse" : ""}`}
          >
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                msg.role === "assistant"
                  ? "bg-gradient-to-br from-[#4F8EF7] to-[#5FD3B3]"
                  : "bg-[#F1F5F9]"
              }`}
            >
              {msg.role === "assistant" ? (
                <Bot className="w-4 h-4 text-white" />
              ) : (
                <User className="w-4 h-4 text-[#64748B]" />
              )}
            </div>

            <div
              className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm ${
                msg.role === "assistant"
                  ? "bg-white border border-[#E2E8F0] text-[#334155] shadow-sm"
                  : "bg-[#4F8EF7] text-white"
              }`}
            >
              {msg.role === "assistant" && msg.id === "welcome" && showWelcome ? (
                <TypewriterText content={msg.content} />
              ) : (
                <span className="whitespace-pre-wrap">{msg.content}</span>
              )}
              <p
                className={`text-[10px] mt-1 ${
                  msg.role === "assistant" ? "text-[#94A3B8]" : "text-white/60"
                }`}
              >
                {new Date(msg.timestamp).toLocaleTimeString("zh-CN", {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </p>
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="flex gap-3">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#4F8EF7] to-[#5FD3B3] flex items-center justify-center shrink-0">
              <Bot className="w-4 h-4 text-white" />
            </div>
            <div className="bg-white border border-[#E2E8F0] rounded-2xl px-4 py-3 shadow-sm">
              <div className="flex gap-1">
                <span className="w-2 h-2 rounded-full bg-[#4F8EF7] animate-bounce" />
                <span className="w-2 h-2 rounded-full bg-[#4F8EF7] animate-bounce" style={{ animationDelay: "0.1s" }} />
                <span className="w-2 h-2 rounded-full bg-[#4F8EF7] animate-bounce" style={{ animationDelay: "0.2s" }} />
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="px-5 py-3 border-t border-[#E2E8F0] bg-white">
        <div className="flex gap-2">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="给 AI 助手发消息..."
            className="flex-1 h-11 rounded-xl border-[#E2E8F0]"
          />
          <Button
            onClick={demoHandleSend}
            disabled={!input.trim() || isTyping}
            className="h-11 w-11 rounded-xl p-0 shrink-0"
          >
            <Send className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  )
}
