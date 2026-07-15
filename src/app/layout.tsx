import type { Metadata, Viewport } from 'next'
import { ThemeProvider } from '@/components/providers/theme-provider'
import { QueryProvider } from '@/components/providers/query-provider'
import './globals.css'

export const metadata: Metadata = {
  title: {
    default: 'Summer40 AI — AI 暑假成长助手',
    template: '%s | Summer40 AI',
  },
  description: 'AI 暑假成长助手 — 打开就知道今天做什么，不需要思考，跟着计划执行。',
  keywords: ['暑假', '学习', '健身', 'AI', '计划', '成长'],
  authors: [{ name: 'Summer40 AI Team' }],
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'Summer40 AI',
  },
  openGraph: {
    title: 'Summer40 AI — AI 暑假成长助手',
    description: '打开就知道今天做什么，不需要思考，跟着计划执行。',
    type: 'website',
    locale: 'zh_CN',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  viewportFit: 'cover',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#F8FAFC' },
    { media: '(prefers-color-scheme: dark)', color: '#0F172A' },
  ],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <head>
        {/* Preload 字体 */}
        <link
          rel="preload"
          href="https://static.font.im/HarmonyOS_Sans_Regular.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </head>
      <body className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <QueryProvider>
            {children}
          </QueryProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
