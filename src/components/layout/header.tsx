'use client'

import * as React from 'react'
import { format } from 'date-fns'
import { zhCN } from 'date-fns/locale'
import { cn } from '@/lib/utils'

interface HeaderProps {
  className?: string
}

const greetings = [
  '早上好 ☀️',
  '上午好 🌤️',
  '中午好 🌞',
  '下午好 🌅',
  '晚上好 🌙',
]

function getGreeting(): string {
  const hour = new Date().getHours()
  if (hour < 9) return greetings[0]!
  if (hour < 11) return greetings[1]!
  if (hour < 13) return greetings[2]!
  if (hour < 18) return greetings[3]!
  return greetings[4]!
}

function getFormattedDate(): string {
  const now = new Date()
  const dayOfWeek = format(now, 'EEEE', { locale: zhCN })
  const dateStr = format(now, 'M月d日')
  return `${dateStr} 星期${dayOfWeek.replace('星期', '')}`
}

export function Header({ className }: HeaderProps) {
  const [mounted, setMounted] = React.useState(false)

  React.useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <header className={cn(
        'flex items-center justify-between px-4 py-3 top-safe-area',
        className
      )}>
        <div className="space-y-0.5">
          <div className="w-32 h-6 bg-[var(--bg-tertiary)] rounded animate-pulse" />
          <div className="w-24 h-4 bg-[var(--bg-tertiary)] rounded animate-pulse" />
        </div>
        <div className="w-10 h-10 bg-[var(--bg-tertiary)] rounded-full animate-pulse" />
      </header>
    )
  }

  return (
    <header className={cn(
      'flex items-center justify-between px-4 py-3 top-safe-area',
      className
    )}>
      {/* 左侧问候语 */}
      <div className="space-y-0.5">
        <h1 className="text-h1 text-[var(--text-primary)]">
          {getGreeting()}
        </h1>
        <p className="text-caption text-[var(--text-secondary)]">
          {getFormattedDate()}
        </p>
      </div>

      {/* 右侧操作 */}
      <div className="flex items-center gap-2">
        {/* 通知按钮 */}
        <button
          type="button"
          className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:text-[var(--primary-500)] hover:bg-[var(--primary-50)] dark:hover:bg-[var(--primary-100)] transition-colors duration-200"
          aria-label="通知"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
            <path d="M13.73 21a2 2 0 0 1-3.46 0" />
          </svg>
          {/* 小红点 */}
          <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-[var(--error)] ring-2 ring-[var(--card-bg)]" />
        </button>
      </div>
    </header>
  )
}
