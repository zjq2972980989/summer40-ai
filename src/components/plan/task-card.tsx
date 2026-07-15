'use client'

import { useState } from 'react'
import type { Task } from '../types'

const styles = {
  card: {
    background: '#FFFFFF',
    borderRadius: '14px',
    padding: '16px',
    marginBottom: '10px',
    boxShadow: '0 1px 3px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04)',
    cursor: 'pointer',
    transition: 'box-shadow 0.2s ease, transform 0.2s ease',
    border: '1px solid #EFF3F7',
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  checkbox: {
    width: '22px',
    height: '22px',
    borderRadius: '50%',
    border: '2px solid #CBD5E1',
    background: 'transparent',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    transition: 'all 0.2s ease',
  },
  checkboxChecked: {
    border: '2px solid #5FD3B3',
    background: '#5FD3B3',
  },
  checkmark: {
    color: '#FFFFFF',
    fontSize: '12px',
    fontWeight: 700,
  },
  title: {
    flex: 1,
    fontSize: '15px',
    fontWeight: 500,
    color: '#1E293B',
    lineHeight: 1.4,
  },
  titleDone: {
    flex: 1,
    fontSize: '15px',
    fontWeight: 500,
    color: '#94A3B8',
    lineHeight: 1.4,
    textDecoration: 'line-through',
  },
  meta: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    flexShrink: 0,
  },
  duration: {
    fontSize: '13px',
    color: '#94A3B8',
    whiteSpace: 'nowrap' as const,
  },
  priorityBadge: (color: string) => ({
    fontSize: '11px',
    fontWeight: 600,
    color: color,
    background: `${color}15`,
    padding: '2px 8px',
    borderRadius: '6px',
    whiteSpace: 'nowrap' as const,
  }),
  statusBadge: (bg: string, color: string) => ({
    fontSize: '11px',
    fontWeight: 600,
    color: color,
    background: bg,
    padding: '2px 8px',
    borderRadius: '6px',
    whiteSpace: 'nowrap' as const,
  }),
  expandIcon: {
    color: '#94A3B8',
    fontSize: '16px',
    transition: 'transform 0.2s ease',
    marginLeft: '4px',
  },
  detail: {
    marginTop: '14px',
    paddingTop: '14px',
    borderTop: '1px solid #F1F5F9',
    fontSize: '14px',
    color: '#475569',
    lineHeight: 1.6,
  },
  detailLabel: {
    fontSize: '12px',
    fontWeight: 600,
    color: '#64748B',
    textTransform: 'uppercase' as const,
    letterSpacing: '0.5px',
    marginBottom: '6px',
  },
  resourceLink: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    padding: '6px 14px',
    borderRadius: '8px',
    fontSize: '13px',
    fontWeight: 500,
    color: '#FFFFFF',
    background: '#4F8EF7',
    border: 'none',
    cursor: 'pointer',
    textDecoration: 'none',
    marginRight: '8px',
    marginTop: '6px',
  },
  fitnessInfo: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '8px',
    marginTop: '8px',
  },
  fitnessItem: {
    background: '#F8FAFC',
    borderRadius: '10px',
    padding: '10px',
    textAlign: 'center' as const,
  },
  fitnessValue: {
    fontSize: '18px',
    fontWeight: 700,
    color: '#1E293B',
  },
  fitnessLabel: {
    fontSize: '11px',
    color: '#94A3B8',
    marginTop: '2px',
  },
}

const priorityConfig = {
  high: { label: '高', color: '#EF4444' },
  medium: { label: '中', color: '#F59E0B' },
  low: { label: '低', color: '#94A3B8' },
}

const statusConfig = {
  pending: { label: '待开始', bg: '#F1F5F9', color: '#64748B' },
  in_progress: { label: '进行中', bg: '#EFF6FF', color: '#4F8EF7' },
  completed: { label: '已完成', bg: '#ECFDF5', color: '#10B981' },
  cancelled: { label: '已取消', bg: '#F1F5F9', color: '#94A3B8' },
}

interface TaskCardProps {
  task: Task
  onToggle: (id: string) => void
}

export default function TaskCard({ task, onToggle }: TaskCardProps) {
  const [expanded, setExpanded] = useState(false)
  const priority = priorityConfig[task.priority]
  const status = statusConfig[task.status]

  const handleToggle = (e: React.MouseEvent) => {
    e.stopPropagation()
    onToggle(task.id)
  }

  return (
    <div
      style={styles.card}
      onClick={() => setExpanded(!expanded)}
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
        <div
          style={{
            ...styles.checkbox,
            ...(task.status === 'completed' ? styles.checkboxChecked : {}),
          }}
          onClick={handleToggle}
          role="checkbox"
          aria-checked={task.status === 'completed'}
          tabIndex={0}
          onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') handleToggle(e as unknown as React.MouseEvent) }}
        >
          {task.status === 'completed' && <span style={styles.checkmark}>✓</span>}
        </div>
        <span style={task.status === 'completed' ? styles.titleDone : styles.title}>
          {task.title}
        </span>
        <div style={styles.meta}>
          {task.estimatedDuration > 0 && (
            <span style={styles.duration}>{task.estimatedDuration}min</span>
          )}
          <span style={styles.priorityBadge(priority.color)}>{priority.label}</span>
          <span style={styles.statusBadge(status.bg, status.color)}>{status.label}</span>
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
          {task.type === 'study' && task.study && (
            <div>
              <div style={styles.detailLabel}>学习任务</div>
              <div>📚 {task.study.courseName}</div>
              <div style={{ color: '#94A3B8', marginTop: '2px' }}>章节：{task.study.chapter}</div>
              {task.study.resourceUrl && (
                <a
                  href={task.study.resourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={styles.resourceLink}
                  onClick={(e) => e.stopPropagation()}
                >
                  {task.study.resourceType === 'bilibili' ? '▶ 去B站' : '📱 打开粉笔'}
                </a>
              )}
            </div>
          )}
          {task.type === 'fitness' && task.fitness && (
            <div>
              <div style={styles.detailLabel}>健身任务</div>
              <div>💪 {task.fitness.exerciseName}</div>
              <div style={styles.fitnessInfo}>
                <div style={styles.fitnessItem}>
                  <div style={styles.fitnessValue}>{task.fitness.sets}</div>
                  <div style={styles.fitnessLabel}>组数</div>
                </div>
                <div style={styles.fitnessItem}>
                  <div style={styles.fitnessValue}>{task.fitness.reps}</div>
                  <div style={styles.fitnessLabel}>次数</div>
                </div>
                {task.fitness.weight && (
                  <div style={styles.fitnessItem}>
                    <div style={styles.fitnessValue}>{task.fitness.weight}kg</div>
                    <div style={styles.fitnessLabel}>重量</div>
                  </div>
                )}
              </div>
              {task.fitness.description && (
                <div style={{ marginTop: '8px', color: '#64748B', fontSize: '13px' }}>
                  {task.fitness.description}
                </div>
              )}
            </div>
          )}
          {task.type === 'general' && (
            <div style={{ color: '#94A3B8' }}>一般任务</div>
          )}
        </div>
      )}
    </div>
  )
}
