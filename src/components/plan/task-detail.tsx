'use client'

import { useState } from 'react'
import type { Task } from '../types'

const styles = {
  panel: {
    background: '#FFFFFF',
    borderRadius: '16px',
    padding: '24px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
    border: '1px solid #EFF3F7',
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    marginBottom: '20px',
  },
  title: {
    fontSize: '18px',
    fontWeight: 600,
    color: '#1E293B',
    flex: 1,
  },
  badge: (color: string, bg: string) => ({
    fontSize: '12px',
    fontWeight: 600,
    color: color,
    background: bg,
    padding: '4px 12px',
    borderRadius: '8px',
  }),
  section: {
    marginBottom: '20px',
  },
  sectionTitle: {
    fontSize: '13px',
    fontWeight: 600,
    color: '#64748B',
    textTransform: 'uppercase' as const,
    letterSpacing: '0.5px',
    marginBottom: '10px',
  },
  infoRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    fontSize: '14px',
    color: '#475569',
    marginBottom: '6px',
  },
  label: {
    color: '#94A3B8',
    minWidth: '50px',
  },
  value: {
    color: '#1E293B',
    fontWeight: 500,
  },
  resourceLinks: {
    display: 'flex',
    gap: '10px',
    marginTop: '12px',
  },
  resourceBtn: (bg: string) => ({
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    padding: '10px 18px',
    borderRadius: '10px',
    fontSize: '14px',
    fontWeight: 500,
    color: '#FFFFFF',
    background: bg,
    border: 'none',
    cursor: 'pointer',
    textDecoration: 'none',
    transition: 'opacity 0.2s ease',
  }),
  imagePlaceholder: {
    width: '100%',
    height: '200px',
    background: '#F1F5F9',
    borderRadius: '12px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#94A3B8',
    fontSize: '14px',
    marginBottom: '16px',
  },
  inputGroup: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '12px',
    marginBottom: '16px',
  },
  inputField: {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '4px',
  },
  inputLabel: {
    fontSize: '12px',
    color: '#94A3B8',
    fontWeight: 500,
  },
  input: {
    width: '100%',
    padding: '10px 12px',
    borderRadius: '10px',
    border: '1.5px solid #E2E8F0',
    fontSize: '14px',
    fontWeight: 600,
    color: '#1E293B',
    background: '#F8FAFC',
    outline: 'none',
    boxSizing: 'border-box' as const,
    transition: 'border-color 0.2s ease',
  },
  notesBox: {
    background: '#FFF7ED',
    borderRadius: '10px',
    padding: '14px',
    fontSize: '13px',
    color: '#9A7B4F',
    lineHeight: 1.6,
    marginBottom: '20px',
  },
  actions: {
    display: 'flex',
    gap: '12px',
    marginTop: '20px',
  },
  primaryBtn: {
    flex: 1,
    padding: '12px 20px',
    borderRadius: '12px',
    fontSize: '15px',
    fontWeight: 600,
    color: '#FFFFFF',
    background: '#4F8EF7',
    border: 'none',
    cursor: 'pointer',
    transition: 'opacity 0.2s ease',
  },
  secondaryBtn: {
    flex: 1,
    padding: '12px 20px',
    borderRadius: '12px',
    fontSize: '15px',
    fontWeight: 600,
    color: '#5FD3B3',
    background: '#ECFDF5',
    border: 'none',
    cursor: 'pointer',
    transition: 'opacity 0.2s ease',
  },
  timeMeta: {
    fontSize: '13px',
    color: '#94A3B8',
    marginTop: '4px',
  },
}

interface TaskDetailProps {
  task: Task
  onStartFocus?: (taskId: string) => void
  onCheckIn?: (taskId: string) => void
  onUpdateSets?: (taskId: string, sets: number, reps: number, weight: number) => void
}

export default function TaskDetail({ task, onStartFocus, onCheckIn, onUpdateSets }: TaskDetailProps) {
  const [sets, setSets] = useState(task.fitness?.sets ?? 0)
  const [reps, setReps] = useState(task.fitness?.reps ?? 0)
  const [weight, setWeight] = useState(task.fitness?.weight ?? 0)

  const handleInputFocus = (e: React.FocusEvent<HTMLInputElement>) => {
    e.currentTarget.style.borderColor = '#4F8EF7'
  }

  const handleInputBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    e.currentTarget.style.borderColor = '#E2E8F0'
  }

  return (
    <div style={styles.panel}>
      <div style={styles.header}>
        <span style={styles.title}>{task.title}</span>
        <span style={styles.badge('#4F8EF7', '#EFF6FF')}>
          {task.type === 'study' ? '学习' : task.type === 'fitness' ? '健身' : '一般'}
        </span>
      </div>

      {task.estimatedDuration > 0 && (
        <div style={styles.timeMeta}>预计时长 {task.estimatedDuration} 分钟</div>
      )}

      {/* Study Detail */}
      {task.type === 'study' && task.study && (
        <div>
          <div style={styles.section}>
            <div style={styles.sectionTitle}>课程信息</div>
            <div style={styles.infoRow}>
              <span style={styles.label}>课程</span>
              <span style={styles.value}>{task.study.courseName}</span>
            </div>
            <div style={styles.infoRow}>
              <span style={styles.label}>章节</span>
              <span style={styles.value}>{task.study.chapter}</span>
            </div>
          </div>

          {task.study.resourceUrl && (
            <div style={styles.section}>
              <div style={styles.sectionTitle}>学习资源</div>
              <div style={styles.resourceLinks}>
                {task.study.resourceType === 'bilibili' && (
                  <a
                    href={task.study.resourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={styles.resourceBtn('#FB7299')}
                  >
                    ▶ 去B站看课
                  </a>
                )}
                {task.study.resourceType === 'fenbi' && (
                  <a
                    href={task.study.resourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={styles.resourceBtn('#4F8EF7')}
                  >
                    📱 打开粉笔刷题
                  </a>
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Fitness Detail */}
      {task.type === 'fitness' && task.fitness && (
        <div>
          <div style={styles.section}>
            <div style={styles.sectionTitle}>动作详情</div>
            <div style={styles.infoRow}>
              <span style={styles.value}>{task.fitness.exerciseName}</span>
            </div>
          </div>

          <div style={styles.imagePlaceholder}>
            <div style={{ textAlign: 'center' as const }}>
              <div style={{ fontSize: '32px', marginBottom: '8px' }}>🏋️</div>
              <div>动作演示图片/GIF</div>
              <div style={{ fontSize: '12px', marginTop: '4px' }}>320 x 240</div>
            </div>
          </div>

          {task.fitness.description && (
            <div style={styles.section}>
              <div style={styles.sectionTitle}>动作讲解</div>
              <div style={{ fontSize: '14px', color: '#475569', lineHeight: 1.6 }}>
                {task.fitness.description}
              </div>
            </div>
          )}

          <div style={styles.section}>
            <div style={styles.sectionTitle}>训练参数</div>
            <div style={styles.inputGroup}>
              <div style={styles.inputField}>
                <span style={styles.inputLabel}>组数</span>
                <input
                  type="number"
                  style={styles.input}
                  value={sets}
                  onChange={(e) => {
                    const v = parseInt(e.target.value, 10) || 0
                    setSets(v)
                    onUpdateSets?.(task.id, v, reps, weight)
                  }}
                  onFocus={handleInputFocus}
                  onBlur={handleInputBlur}
                  min={0}
                />
              </div>
              <div style={styles.inputField}>
                <span style={styles.inputLabel}>次数</span>
                <input
                  type="number"
                  style={styles.input}
                  value={reps}
                  onChange={(e) => {
                    const v = parseInt(e.target.value, 10) || 0
                    setReps(v)
                    onUpdateSets?.(task.id, sets, v, weight)
                  }}
                  onFocus={handleInputFocus}
                  onBlur={handleInputBlur}
                  min={0}
                />
              </div>
              <div style={styles.inputField}>
                <span style={styles.inputLabel}>重量 (kg)</span>
                <input
                  type="number"
                  style={styles.input}
                  value={weight}
                  onChange={(e) => {
                    const v = parseFloat(e.target.value) || 0
                    setWeight(v)
                    onUpdateSets?.(task.id, sets, reps, v)
                  }}
                  onFocus={handleInputFocus}
                  onBlur={handleInputBlur}
                  min={0}
                  step={0.5}
                />
              </div>
            </div>
          </div>

          {task.fitness.notes && (
            <div style={styles.notesBox}>
              ⚠️ {task.fitness.notes}
            </div>
          )}

          {/* Set progress */}
          {sets > 0 && (
            <div style={styles.section}>
              <div style={styles.sectionTitle}>组数进度</div>
              <div style={{
                display: 'flex',
                gap: '8px',
                flexWrap: 'wrap' as const,
              }}>
                {Array.from({ length: sets }, (_, i) => (
                  <div
                    key={i}
                    style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: '50%',
                      background: i < (task.status === 'completed' ? sets : 0) ? '#5FD3B3' : '#F1F5F9',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '13px',
                      fontWeight: 600,
                      color: i < (task.status === 'completed' ? sets : 0) ? '#FFFFFF' : '#94A3B8',
                      transition: 'all 0.2s ease',
                    }}
                  >
                    {i + 1}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Action Buttons */}
      <div style={styles.actions}>
        {task.status !== 'completed' && onStartFocus && (
          <button
            style={styles.primaryBtn}
            onClick={() => onStartFocus(task.id)}
            onMouseEnter={(e) => { e.currentTarget.style.opacity = '0.85' }}
            onMouseLeave={(e) => { e.currentTarget.style.opacity = '1' }}
          >
            🎯 开始专注
          </button>
        )}
        {onCheckIn && (
          <button
            style={styles.secondaryBtn}
            onClick={() => onCheckIn(task.id)}
            onMouseEnter={(e) => { e.currentTarget.style.opacity = '0.85' }}
            onMouseLeave={(e) => { e.currentTarget.style.opacity = '1' }}
          >
            {task.status === 'completed' ? '✅ 已打卡' : '📌 打卡'}
          </button>
        )}
      </div>
    </div>
  )
}
