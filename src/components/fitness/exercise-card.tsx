'use client'

import { useState } from 'react'
import type { Exercise } from '../types'

const styles = {
  card: {
    background: '#FFFFFF',
    borderRadius: '16px',
    padding: '18px',
    boxShadow: '0 1px 3px rgba(0,0,0,0.06)',
    border: '1px solid #EFF3F7',
    cursor: 'pointer',
    transition: 'box-shadow 0.2s ease, transform 0.2s ease',
    marginBottom: '10px',
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  statusDot: (completed: boolean) => ({
    width: '10px',
    height: '10px',
    borderRadius: '50%',
    background: completed ? '#5FD3B3' : '#E2E8F0',
    flexShrink: 0,
    transition: 'background 0.3s ease',
  }),
  name: {
    flex: 1,
    fontSize: '15px',
    fontWeight: 600,
    color: '#1E293B',
  },
  summary: {
    display: 'flex',
    gap: '12px',
    alignItems: 'center',
  },
  summaryItem: {
    fontSize: '12px',
    color: '#94A3B8',
    background: '#F8FAFC',
    padding: '3px 10px',
    borderRadius: '6px',
    whiteSpace: 'nowrap' as const,
  },
  expandIcon: {
    color: '#94A3B8',
    fontSize: '14px',
    transition: 'transform 0.2s ease',
    marginLeft: '4px',
  },
  detail: {
    marginTop: '14px',
    paddingTop: '14px',
    borderTop: '1px solid #F1F5F9',
  },
  progressRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    marginBottom: '12px',
  },
  setProgress: {
    flex: 1,
    height: '6px',
    background: '#F1F5F9',
    borderRadius: '3px',
    overflow: 'hidden',
  },
  setFill: (rate: number) => ({
    height: '100%',
    width: `${Math.min(rate * 100, 100)}%`,
    background: 'linear-gradient(90deg, #4F8EF7, #5FD3B3)',
    borderRadius: '3px',
    transition: 'width 0.4s ease',
  }),
  progressText: {
    fontSize: '12px',
    color: '#94A3B8',
    fontWeight: 600,
    minWidth: '40px',
    textAlign: 'right' as const,
  },
  setCircles: {
    display: 'flex',
    gap: '8px',
    flexWrap: 'wrap' as const,
  },
  setCircle: (done: boolean) => ({
    width: '32px',
    height: '32px',
    borderRadius: '50%',
    background: done ? '#5FD3B3' : '#F1F5F9',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '12px',
    fontWeight: 700,
    color: done ? '#FFFFFF' : '#94A3B8',
    transition: 'all 0.2s ease',
    cursor: 'pointer',
  }),
}

interface ExerciseCardProps {
  exercise: Exercise
  onToggleSet?: (exerciseId: string, setIndex: number) => void
  onClick?: (id: string) => void
}

export default function ExerciseCard({ exercise, onToggleSet, onClick }: ExerciseCardProps) {
  const [expanded, setExpanded] = useState(false)
  const progress = exercise.sets > 0 ? exercise.currentSet / exercise.sets : 0

  return (
    <div
      style={styles.card}
      onClick={() => {
        setExpanded(!expanded)
        onClick?.(exercise.id)
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.08)'
        e.currentTarget.style.transform = 'translateY(-1px)'
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.06)'
        e.currentTarget.style.transform = 'translateY(0)'
      }}
    >
      <div style={styles.header}>
        <div style={styles.statusDot(exercise.completed)} />
        <span style={styles.name}>{exercise.name}</span>
        <div style={styles.summary}>
          <span style={styles.summaryItem}>{exercise.sets}组</span>
          <span style={styles.summaryItem}>{exercise.reps}次</span>
          {exercise.weight && <span style={styles.summaryItem}>{exercise.weight}kg</span>}
          <span style={{
            ...styles.expandIcon,
            transform: expanded ? 'rotate(180deg)' : 'rotate(0deg)',
          }}>
            ▼
          </span>
        </div>
      </div>

      {expanded && (
        <div style={styles.detail}>
          {/* Progress bar */}
          <div style={styles.progressRow}>
            <span style={{ fontSize: '12px', color: '#64748B', fontWeight: 500 }}>
              进度
            </span>
            <div style={styles.setProgress}>
              <div style={styles.setFill(progress)} />
            </div>
            <span style={styles.progressText}>
              {exercise.currentSet}/{exercise.sets}
            </span>
          </div>

          {/* Set circles */}
          <div style={styles.setCircles}>
            {Array.from({ length: exercise.sets }, (_, i) => (
              <div
                key={i}
                style={styles.setCircle(i < exercise.currentSet)}
                onClick={(e) => {
                  e.stopPropagation()
                  onToggleSet?.(exercise.id, i)
                }}
                onMouseEnter={(e) => {
                  if (i >= exercise.currentSet) {
                    e.currentTarget.style.background = '#DBEAFE'
                    e.currentTarget.style.color = '#4F8EF7'
                  }
                }}
                onMouseLeave={(e) => {
                  if (i >= exercise.currentSet) {
                    e.currentTarget.style.background = '#F1F5F9'
                    e.currentTarget.style.color = '#94A3B8'
                  }
                }}
              >
                {i + 1}
              </div>
            ))}
          </div>

          {exercise.description && (
            <div style={{
              marginTop: '10px',
              fontSize: '13px',
              color: '#64748B',
              lineHeight: 1.5,
            }}>
              {exercise.description}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
