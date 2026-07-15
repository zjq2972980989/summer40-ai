'use client'

import { useMemo } from 'react'
import TaskCard from './task-card'
import type { Task, TimeSlot } from '../types'

const styles = {
  container: {
    padding: '0',
  },
  loadingContainer: {
    display: 'flex',
    flexDirection: 'column' as const,
    alignItems: 'center',
    justifyContent: 'center',
    padding: '48px 20px',
    gap: '16px',
  },
  spinner: {
    width: '36px',
    height: '36px',
    border: '3px solid #E2E8F0',
    borderTopColor: '#4F8EF7',
    borderRadius: '50%',
    animation: 'spin 0.8s linear infinite',
  },
  loadingText: {
    fontSize: '14px',
    color: '#94A3B8',
  },
  emptyContainer: {
    display: 'flex',
    flexDirection: 'column' as const,
    alignItems: 'center',
    justifyContent: 'center',
    padding: '48px 20px',
    gap: '12px',
    background: '#FFFFFF',
    borderRadius: '16px',
    border: '1px dashed #E2E8F0',
  },
  emptyIcon: {
    fontSize: '40px',
    opacity: 0.5,
  },
  emptyTitle: {
    fontSize: '16px',
    fontWeight: 600,
    color: '#64748B',
  },
  emptyDesc: {
    fontSize: '13px',
    color: '#94A3B8',
  },
  section: {
    marginBottom: '24px',
  },
  sectionHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    marginBottom: '12px',
    padding: '0 4px',
  },
  sectionDot: (color: string) => ({
    width: '10px',
    height: '10px',
    borderRadius: '50%',
    background: color,
    flexShrink: 0,
  }),
  sectionLabel: {
    fontSize: '14px',
    fontWeight: 600,
    color: '#1E293B',
  },
  sectionCount: {
    fontSize: '12px',
    color: '#94A3B8',
    marginLeft: 'auto',
  },
  taskList: {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '0',
  },
  style: `
    @keyframes spin {
      to { transform: rotate(360deg); }
    }
  `,
}

interface TaskListProps {
  tasks: Task[]
  loading?: boolean
  onToggleTask: (id: string) => void
}

function getTimeSlot(time: string | undefined): TimeSlot {
  if (!time) return 'morning'
  const hour = parseInt(time.split(':')[0], 10)
  if (hour < 12) return 'morning'
  if (hour < 18) return 'afternoon'
  return 'evening'
}

const slotConfig: Record<TimeSlot, { label: string; color: string }> = {
  morning: { label: '上午', color: '#F59E0B' },
  afternoon: { label: '下午', color: '#4F8EF7' },
  evening: { label: '晚上', color: '#8B5CF6' },
}

export default function TaskList({ tasks, loading = false, onToggleTask }: TaskListProps) {
  const grouped = useMemo(() => {
    const groups: Record<TimeSlot, Task[]> = { morning: [], afternoon: [], evening: [] }
    for (const task of tasks) {
      const slot = getTimeSlot(task.time)
      groups[slot].push(task)
    }
    // Sort tasks within each slot
    for (const slot of Object.keys(groups) as TimeSlot[]) {
      groups[slot].sort((a, b) => {
        if (!a.time) return -1
        if (!b.time) return 1
        return a.time.localeCompare(b.time)
      })
    }
    return groups
  }, [tasks])

  if (loading) {
    return (
      <div style={styles.container}>
        <div style={styles.loadingContainer}>
          <div style={styles.spinner} />
          <div style={styles.loadingText}>加载任务中...</div>
        </div>
        <style>{styles.style}</style>
      </div>
    )
  }

  if (tasks.length === 0) {
    return (
      <div style={styles.container}>
        <div style={styles.emptyContainer}>
          <div style={styles.emptyIcon}>📋</div>
          <div style={styles.emptyTitle}>暂无任务</div>
          <div style={styles.emptyDesc}>点击下方添加今日计划吧</div>
        </div>
      </div>
    )
  }

  const slots: TimeSlot[] = ['morning', 'afternoon', 'evening']

  return (
    <div style={styles.container}>
      <style>{styles.style}</style>
      {slots.map((slot) => {
        const slotTasks = grouped[slot]
        if (slotTasks.length === 0) return null
        const config = slotConfig[slot]
        return (
          <div key={slot} style={styles.section}>
            <div style={styles.sectionHeader}>
              <div style={styles.sectionDot(config.color)} />
              <span style={styles.sectionLabel}>{config.label}</span>
              <span style={styles.sectionCount}>{slotTasks.length} 项</span>
            </div>
            <div style={styles.taskList}>
              {slotTasks.map((task) => (
                <TaskCard key={task.id} task={task} onToggle={onToggleTask} />
              ))}
            </div>
          </div>
        )
      })}
    </div>
  )
}
