'use client'

import type { DayInfo } from '../types'

const styles = {
  container: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    background: '#FFFFFF',
    borderRadius: '16px',
    padding: '16px 20px',
    boxShadow: '0 1px 3px rgba(0,0,0,0.06)',
    border: '1px solid #EFF3F7',
  },
  navBtn: {
    width: '36px',
    height: '36px',
    borderRadius: '50%',
    border: '1.5px solid #E2E8F0',
    background: '#FFFFFF',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '16px',
    color: '#64748B',
    transition: 'all 0.2s ease',
    flexShrink: 0,
  },
  center: {
    display: 'flex',
    flexDirection: 'column' as const,
    alignItems: 'center',
    gap: '4px',
  },
  dayLabel: {
    fontSize: '16px',
    fontWeight: 700,
    color: '#1E293B',
  },
  dateLabel: {
    fontSize: '13px',
    color: '#94A3B8',
  },
  ringContainer: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    flexShrink: 0,
  },
  ring: {
    position: 'relative' as const,
    width: '44px',
    height: '44px',
  },
  ringBg: {
    fill: 'none',
    stroke: '#F1F5F9',
    strokeWidth: 3,
  },
  ringProgress: (rate: number) => ({
    fill: 'none',
    stroke: rate >= 100 ? '#5FD3B3' : '#4F8EF7',
    strokeWidth: 3,
    strokeLinecap: 'round' as const,
    strokeDasharray: `${2 * Math.PI * 18}`,
    strokeDashoffset: `${2 * Math.PI * 18 * (1 - rate / 100)}`,
    transition: 'stroke-dashoffset 0.6s ease, stroke 0.3s ease',
    transform: 'rotate(-90deg)',
    transformOrigin: 'center',
  }),
  ringText: {
    position: 'absolute' as const,
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    fontSize: '11px',
    fontWeight: 700,
    color: '#1E293B',
  },
  percentText: {
    fontSize: '12px',
    fontWeight: 600,
    color: '#94A3B8',
  },
}

interface DaySelectorProps {
  dayInfo: DayInfo
  onPrevDay: () => void
  onNextDay: () => void
}

export default function DaySelector({ dayInfo, onPrevDay, onNextDay }: DaySelectorProps) {
  const radius = 18
  const circumference = 2 * Math.PI * radius
  const offset = circumference * (1 - dayInfo.completionRate / 100)

  return (
    <div style={styles.container}>
      <button
        style={styles.navBtn}
        onClick={onPrevDay}
        aria-label="前一天"
        onMouseEnter={(e) => {
          e.currentTarget.style.borderColor = '#4F8EF7'
          e.currentTarget.style.color = '#4F8EF7'
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.borderColor = '#E2E8F0'
          e.currentTarget.style.color = '#64748B'
        }}
      >
        ‹
      </button>

      <div style={styles.center}>
        <div style={styles.dayLabel}>Day {dayInfo.dayNumber}</div>
        <div style={styles.dateLabel}>{dayInfo.date}</div>
      </div>

      <div style={styles.ringContainer}>
        <div style={styles.ring}>
          <svg width="44" height="44" viewBox="0 0 44 44">
            <circle cx="22" cy="22" r={radius} style={styles.ringBg} />
            <circle
              cx="22"
              cy="22"
              r={radius}
              style={{
                ...styles.ringProgress(dayInfo.completionRate),
                strokeDashoffset: offset,
              }}
            />
          </svg>
          <span style={styles.ringText}>{Math.round(dayInfo.completionRate)}%</span>
        </div>
      </div>

      <button
        style={styles.navBtn}
        onClick={onNextDay}
        aria-label="后一天"
        onMouseEnter={(e) => {
          e.currentTarget.style.borderColor = '#4F8EF7'
          e.currentTarget.style.color = '#4F8EF7'
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.borderColor = '#E2E8F0'
          e.currentTarget.style.color = '#64748B'
        }}
      >
        ›
      </button>
    </div>
  )
}
