'use client'

import type { FocusStatus } from '../types'

const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column' as const,
    alignItems: 'center',
    padding: '32px 0',
  },
  timerWrapper: {
    position: 'relative' as const,
    width: '220px',
    height: '220px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  svg: {
    position: 'absolute' as const,
    top: 0,
    left: 0,
  },
  ringBg: {
    fill: 'none',
    stroke: '#F1F5F9',
    strokeWidth: 6,
  },
  ringProgress: (color: string, progress: number) => ({
    fill: 'none',
    stroke: color,
    strokeWidth: 6,
    strokeLinecap: 'round' as const,
    strokeDasharray: `${2 * Math.PI * 95}`,
    strokeDashoffset: `${2 * Math.PI * 95 * (1 - progress)}`,
    transition: 'stroke-dashoffset 0.5s ease, stroke 0.3s ease',
    transform: 'rotate(-90deg)',
    transformOrigin: 'center',
  }),
  timeDisplay: {
    display: 'flex',
    flexDirection: 'column' as const,
    alignItems: 'center',
    gap: '4px',
    zIndex: 1,
  },
  time: {
    fontSize: '56px',
    fontWeight: 700,
    color: '#1E293B',
    fontVariantNumeric: 'tabular-nums' as const,
    letterSpacing: '2px',
    lineHeight: 1,
  },
  statusText: {
    fontSize: '14px',
    fontWeight: 500,
    color: '#64748B',
  },
  style: `
    @keyframes pulse-ring {
      0% { box-shadow: 0 0 0 0 rgba(79, 142, 247, 0.4); }
      70% { box-shadow: 0 0 0 12px rgba(79, 142, 247, 0); }
      100% { box-shadow: 0 0 0 0 rgba(79, 142, 247, 0); }
    }
  `,
}

interface TimerProps {
  timeRemaining: number // seconds
  totalDuration: number // seconds
  status: FocusStatus
}

function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60)
  const s = seconds % 60
  return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`
}

function getStatusLabel(status: FocusStatus): string {
  switch (status) {
    case 'idle': return '准备开始'
    case 'focusing': return '专注中'
    case 'resting': return '休息中'
    case 'paused': return '已暂停'
    case 'completed': return '已完成'
  }
}

function getStatusColor(status: FocusStatus): string {
  switch (status) {
    case 'focusing': return '#4F8EF7'
    case 'resting': return '#5FD3B3'
    case 'paused': return '#F59E0B'
    case 'completed': return '#5FD3B3'
    case 'idle': return '#CBD5E1'
  }
}

export default function Timer({ timeRemaining, totalDuration, status }: TimerProps) {
  const progress = totalDuration > 0 ? 1 - timeRemaining / totalDuration : 0
  const color = getStatusColor(status)
  const isActive = status === 'focusing' || status === 'resting'

  return (
    <div style={styles.container}>
      <style>{styles.style}</style>
      <div
        style={{
          ...styles.timerWrapper,
          animation: isActive ? 'pulse-ring 2s infinite' : 'none',
          borderRadius: '50%',
        }}
      >
        <svg width="220" height="220" viewBox="0 0 220 220" style={styles.svg}>
          <circle cx="110" cy="110" r="95" style={styles.ringBg} />
          <circle
            cx="110"
            cy="110"
            r="95"
            style={styles.ringProgress(color, progress)}
          />
        </svg>
        <div style={styles.timeDisplay}>
          <div style={styles.time}>{formatTime(timeRemaining)}</div>
          <div style={{ ...styles.statusText, color }}>{getStatusLabel(status)}</div>
        </div>
      </div>
    </div>
  )
}
