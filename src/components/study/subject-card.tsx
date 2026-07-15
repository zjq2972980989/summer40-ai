'use client'

import ProgressBar from './progress-bar'
import type { Subject } from '../types'

const styles = {
  card: {
    background: '#FFFFFF',
    borderRadius: '16px',
    padding: '20px',
    boxShadow: '0 1px 3px rgba(0,0,0,0.06)',
    border: '1px solid #EFF3F7',
    cursor: 'pointer',
    transition: 'box-shadow 0.2s ease, transform 0.2s ease',
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    gap: '14px',
    marginBottom: '16px',
  },
  iconBox: (bg: string) => ({
    width: '44px',
    height: '44px',
    borderRadius: '12px',
    background: bg,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '22px',
    flexShrink: 0,
  }),
  info: {
    flex: 1,
  },
  name: {
    fontSize: '16px',
    fontWeight: 600,
    color: '#1E293B',
    marginBottom: '2px',
  },
  subtitle: {
    fontSize: '12px',
    color: '#94A3B8',
  },
  badge: (color: string) => ({
    fontSize: '11px',
    fontWeight: 600,
    color: color,
    background: `${color}15`,
    padding: '3px 10px',
    borderRadius: '6px',
    whiteSpace: 'nowrap' as const,
  }),
  progressSection: {
    marginTop: '0',
  },
  statsRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: '8px',
  },
  statItem: {
    fontSize: '12px',
    color: '#94A3B8',
  },
  statValue: {
    fontWeight: 600,
    color: '#64748B',
  },
}

interface SubjectCardProps {
  subject: Subject
  onClick?: (id: string) => void
}

export default function SubjectCard({ subject, onClick }: SubjectCardProps) {
  return (
    <div
      style={styles.card}
      onClick={() => onClick?.(subject.id)}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.08)'
        e.currentTarget.style.transform = 'translateY(-2px)'
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.06)'
        e.currentTarget.style.transform = 'translateY(0)'
      }}
    >
      <div style={styles.header}>
        <div style={styles.iconBox(`${subject.color}20`)}>
          {subject.icon}
        </div>
        <div style={styles.info}>
          <div style={styles.name}>{subject.name}</div>
          <div style={styles.subtitle}>
            {subject.progress >= 100 ? '已学完' : `已学 ${Math.round(subject.progress)}%`}
          </div>
        </div>
        <span style={styles.badge(subject.color)}>
          {subject.progress >= 100 ? '✅' : '📖'}
        </span>
      </div>

      <div style={styles.progressSection}>
        <ProgressBar
          percent={subject.progress}
          fromColor={subject.color}
          toColor={subject.color}
        />
      </div>

      <div style={styles.statsRow}>
        <span style={styles.statItem}>
          进度：<span style={styles.statValue}>{Math.round(subject.progress)}%</span>
        </span>
      </div>
    </div>
  )
}
