"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Sparkles, Eye, EyeOff } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { useAppStore } from "@/lib/stores/store"

export default function LoginPage() {
  const router = useRouter()
  const { isRegisterMode, setRegisterMode, setUser, setLoggedIn } = useAppStore()

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [nickname, setNickname] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const validate = (): boolean => {
    if (!email.trim()) { setError("请输入邮箱"); return false }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setError("邮箱格式不正确"); return false }
    if (password.length < 6) { setError("密码至少6位"); return false }
    if (isRegisterMode && !nickname.trim()) { setError("请输入昵称"); return false }
    setError("")
    return true
  }

  const handleSubmit = async () => {
    if (!validate()) return
    setLoading(true)
    // Simulate auth delay
    await new Promise((r) => setTimeout(r, 800))
    setUser({ name: nickname || email.split("@")[0] || "用户", nickname: nickname || "用户", email })
    setLoggedIn(true)
    setLoading(false)
    router.push("/")
  }

  const toggleMode = () => {
    setRegisterMode(!isRegisterMode)
    setError("")
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col items-center justify-center px-6">
      <div className="flex flex-col items-center mb-10">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#4F8EF7] to-[#5FD3B3] flex items-center justify-center shadow-lg mb-4">
          <Sparkles className="w-8 h-8 text-white" />
        </div>
        <h1 className="text-2xl font-bold text-[#0F172A] tracking-tight">Summer40</h1>
        <p className="text-[#64748B] text-sm mt-1">AI 成长助手</p>
      </div>

      <Card className="w-full max-w-sm border-[#E2E8F0] shadow-sm">
        <CardContent className="pt-8 pb-6 px-6">
          <h2 className="text-lg font-semibold text-[#0F172A] text-center mb-6">
            {isRegisterMode ? "创建账号" : "欢迎回来"}
          </h2>

          {error && (
            <div className="bg-[#FEF2F2] border border-[#FECACA] rounded-lg px-4 py-2.5 mb-4">
              <p className="text-sm text-[#DC2626]">{error}</p>
            </div>
          )}

          <div className="space-y-4">
            {isRegisterMode && (
              <div>
                <label className="block text-sm font-medium text-[#334155] mb-1.5">昵称</label>
                <Input
                  placeholder="你的昵称"
                  value={nickname}
                  onChange={(e) => setNickname(e.target.value)}
                />
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-[#334155] mb-1.5">邮箱</label>
              <Input
                type="email"
                placeholder="example@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#334155] mb-1.5">密码</label>
              <div className="relative">
                <Input
                  type={showPassword ? "text" : "password"}
                  placeholder="至少6位密码"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#94A3B8] hover:text-[#64748B]"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <Button
              className="w-full h-11 text-base mt-2"
              onClick={handleSubmit}
              disabled={loading}
            >
              {loading ? "处理中..." : isRegisterMode ? "注册" : "登录"}
            </Button>
          </div>

          <div className="mt-6 text-center">
            <button
              type="button"
              onClick={toggleMode}
              className="text-sm text-[#4F8EF7] hover:text-[#3d7ae0] transition-colors"
            >
              {isRegisterMode ? "已有账号？去登录" : "没有账号？注册"}
            </button>
          </div>
        </CardContent>
      </Card>

      <p className="mt-8 text-xs text-[#94A3B8]">开始成长 ✨</p>
    </div>
  )
}
