'use client'

import type { FocusMode, FocusStatus } from '../types'

const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column' as const,
    alignItems: 'center',
    gap: '20px',
    padding: '0 0 16px',
  },
  taskName: {
    fontSize: '15px',
    fontWeight: 500,
    color: '#64748B',
    textAlign: 'center' as const,
  },
  modeSelector: {
    display: 'flex',
    gap: '8px',
    background: '#F1F5F9',
    borderRadius: '12px',
    padding: '4px',
  },
  modeBtn: (active: boolean, color: string) => ({
    padding: '8px 16px',
    borderRadius: '10px',
    fontSize: '13px',
    fontWeight: 600,
    color: active ? '#FFFFFF' : '#64748B',
    background: active ? color : 'transparent',
    border: 'none',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
  }),
  controls: {
    display: 'flex',
    gap: '12px',
    alignItems: 'center',
  },
  mainBtn: (bg: string, color: string) => ({
    width: '64px',
    height: '64px',
    borderRadius: '50%',
    border: 'none',
    background: bg,
    color: color,
    fontSize: '24px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
    transition: 'all 0.2s ease',
  }),
  secondaryBtn: {
    width: '44px',
    height: '44px',
    borderRadius: '50%',
    border: '1.5px solid #E2E8F0',
    background: '#FFFFFF',
    color: '#94A3B8',
    fontSize: '18px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'all 0.2s ease',
  },
  modeLabel: {
    fontSize: '12px',
    color: '#94A3B8',
  },
}

interface TimerControlsProps {
  mode: FocusMode
  status: FocusStatus
  taskName?: string
  onModeChange: (mode: FocusMode) => void
  onStart: () => void
  onPause: () => void
  onResume: () => void
  onStop: () => void
}

const modeConfig: { value: FocusMode; label: string; duration: string; color: string }[] = [
  { value: 'focus', label: '专注', duration: '25min', color: '#4F8EF7' },
  { value: 'shortBreak', label: '短休', duration: '5min', color: '#5FD3B3' },
  { value: 'longBreak', label: '长休', duration: '15min', color: '#8B5CF6' },
]

export default function TimerControls({
  mode,
  status,
  taskName,
  onModeChange,
  onStart,
  onPause,
  onResume,
  onStop,
}: TimerControlsProps) {
  const isRunning = status === 'focusing' || status === 'resting'
  const isPaused = status === 'paused'
  const isIdle = status === 'idle' || status === 'completed'

  return (
    <div style={styles.container}>
      {taskName && <div style={styles.taskName}>当前：{taskName}</div>}

      <div style={styles.modeSelector}>
        {modeConfig.map((m) => (
          <button
            key={m.value}
            style={styles.modeBtn(mode === m.value, m.color)}
            onClick={() => onModeChange(m.value)}
            disabled={isRunning || isPaused}
          >
            {m.label}
            <span style={{ ...styles.modeLabel, display: 'block', marginTop: '1px' }}>
              {m.duration}
            </span>
          </button>
        ))}
      </div>

      <div style={styles.controls}>
        {/* Stop button - only show when running or paused */}
        {!isIdle && (
          <button
            style={styles.secondaryBtn}
            onClick={onStop}
            aria-label="停止"
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = '#EF4444'
              e.currentTarget.style.color = '#EF4444'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = '#E2E8F0'
              e.currentTarget.style.color = '#94A3B8'
            }}
          >
            ■
          </button>
        )}

        {/* Main play/pause/resume button */}
        {isIdle ? (
          <button
            style={styles.mainBtn('#4F8EF7', '#FFFFFF')}
            onClick={onStart}
            aria-label="开始"
            onMouseEnter={(e) => { e.currentTarget.style.transform = 'scale(1.05)' }}
            onMouseLeave={(e) => { e.currentTarget.style.transform = 'scale(1)' }}
          >
            ▶
          </button>
        ) : isRunning ? (
          <button
            style={styles.mainBtn('#F59E0B', '#FFFFFF')}
            onClick={onPause}
            aria-label="暂停"
            onMouseEnter={(e) => { e.currentTarget.style.transform = 'scale(1.05)' }}
            onMouseLeave={(e) => { e.currentTarget.style.transform = 'scale(1)' }}
          >
            ❚❚
          </button>
        ) : (
          <button
            style={styles.mainBtn('#4F8EF7', '#FFFFFF')}
            onClick={onResume}
            aria-label="继续"
            onMouseEnter={(e) => { e.currentTarget.style.transform = 'scale(1.05)' }}
            onMouseLeave={(e) => { e.currentTarget.style.transform = 'scale(1)' }}
          >
            ▶
          </button>
        )}
      </div>
    </div>
  )
}
