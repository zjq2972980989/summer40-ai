import { Header } from '@/components/layout/header'
import { BottomNav } from '@/components/layout/bottom-nav'

export default function MainLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="relative flex flex-col min-h-dvh bg-[var(--bg-primary)]">
      {/* 顶部栏 */}
      <Header />

      {/* 主内容区 */}
      <main className="flex-1 px-4 pb-24 content-safe-area">
        {children}
      </main>

      {/* 底部导航 */}
      <BottomNav />
    </div>
  )
}
