'use client'

import type { FocusSession } from '../types'

const styles = {
  container: {
    background: '#FFFFFF',
    borderRadius: '20px',
    padding: '32px 24px',
    textAlign: 'center' as const,
    boxShadow: '0 2px 16px rgba(0,0,0,0.06)',
    border: '1px solid #EFF3F7',
  },
  icon: {
    fontSize: '48px',
    marginBottom: '12px',
  },
  title: {
    fontSize: '20px',
    fontWeight: 700,
    color: '#1E293B',
    marginBottom: '4px',
  },
  subtitle: {
    fontSize: '14px',
    color: '#94A3B8',
    marginBottom: '24px',
  },
  stats: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '12px',
    marginBottom: '24px',
  },
  statBox: {
    background: '#F8FAFC',
    borderRadius: '14px',
    padding: '16px 8px',
  },
  statValue: {
    fontSize: '24px',
    fontWeight: 700,
    color: '#1E293B',
  },
  statLabel: {
    fontSize: '12px',
    color: '#94A3B8',
    marginTop: '4px',
  },
  encouragement: {
    fontSize: '15px',
    fontWeight: 500,
    color: '#4F8EF7',
    lineHeight: 1.6,
    padding: '16px',
    background: '#EFF6FF',
    borderRadius: '12px',
  },
}

const encouragements = [
  '太棒了！每一个番茄都是进步的见证 🍅',
  '专注是最好的成长方式，继续保持！✨',
  '今天的努力是明天的底气，加油！💪',
  '又完成了一个专注周期，离目标更近了！🎯',
  '自律即自由，你做到了！🌟',
]

interface SessionSummaryProps {
  session: FocusSession
  onClose?: () => void
}

function formatDuration(minutes: number): string {
  if (minutes < 60) return `${minutes} 分钟`
  const h = Math.floor(minutes / 60)
  const m = minutes % 60
  return m > 0 ? `${h} 小时 ${m} 分钟` : `${h} 小时`
}

export default function SessionSummary({ session, onClose }: SessionSummaryProps) {
  const encouragement = encouragements[session.tomatoCount % encouragements.length]

  return (
    <div style={styles.container}>
      <div style={styles.icon}>🍅</div>
      <div style={styles.title}>专注完成！</div>
      <div style={styles.subtitle}>
        {session.mode === 'focus' ? '专注' : session.mode === 'shortBreak' ? '短休' : '长休'}时段已结束
      </div>

      <div style={styles.stats}>
        <div style={styles.statBox}>
          <div style={styles.statValue}>{formatDuration(session.duration)}</div>
          <div style={styles.statLabel}>总时长</div>
        </div>
        <div style={styles.statBox}>
          <div style={styles.statValue}>{session.completedTasks}</div>
          <div style={styles.statLabel}>完成任务</div>
        </div>
        <div style={styles.statBox}>
          <div style={styles.statValue}>{session.tomatoCount}</div>
          <div style={styles.statLabel}>番茄数</div>
        </div>
      </div>

      <div style={styles.encouragement}>
        {encouragement}
      </div>
    </div>
  )
}
