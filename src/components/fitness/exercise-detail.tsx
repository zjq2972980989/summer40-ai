'use client'

import { useState } from 'react'
import ExerciseImage from './exercise-image'
import SetCounter from './set-counter'
import type { Exercise } from '../types'

const styles = {
  panel: {
    background: '#FFFFFF',
    borderRadius: '20px',
    padding: '24px',
    boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
    border: '1px solid #EFF3F7',
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: '20px',
  },
  nameRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
  },
  name: {
    fontSize: '18px',
    fontWeight: 700,
    color: '#1E293B',
  },
  statusBadge: (completed: boolean) => ({
    fontSize: '12px',
    fontWeight: 600,
    color: completed ? '#10B981' : '#64748B',
    background: completed ? '#ECFDF5' : '#F1F5F9',
    padding: '4px 12px',
    borderRadius: '8px',
  }),
  completeCheckbox: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: 500,
    color: '#64748B',
  },
  checkbox: (done: boolean) => ({
    width: '24px',
    height: '24px',
    borderRadius: '6px',
    border: `2px solid ${done ? '#5FD3B3' : '#CBD5E1'}`,
    background: done ? '#5FD3B3' : 'transparent',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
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
  description: {
    fontSize: '14px',
    color: '#475569',
    lineHeight: 1.7,
    background: '#F8FAFC',
    borderRadius: '12px',
    padding: '16px',
  },
  notesBox: {
    background: '#FFF7ED',
    borderRadius: '12px',
    padding: '16px',
    fontSize: '13px',
    color: '#9A7B4F',
    lineHeight: 1.6,
    border: '1px solid #FFEDD5',
  },
  notesTitle: {
    fontWeight: 600,
    marginBottom: '6px',
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
  },
  inputRow: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '12px',
    marginBottom: '16px',
  },
  inputGroup: {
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
    padding: '10px 14px',
    borderRadius: '10px',
    border: '1.5px solid #E2E8F0',
    fontSize: '15px',
    fontWeight: 600,
    color: '#1E293B',
    background: '#F8FAFC',
    outline: 'none',
    boxSizing: 'border-box' as const,
    transition: 'border-color 0.2s ease',
  },
}

interface ExerciseDetailProps {
  exercise: Exercise
  onToggleSet: (exerciseId: string, setIndex: number) => void
  onUpdateExercise: (exercise: Exercise) => void
  onComplete: (exerciseId: string) => void
}

export default function ExerciseDetail({
  exercise,
  onToggleSet,
  onUpdateExercise,
  onComplete,
}: ExerciseDetailProps) {
  const [localReps, setLocalReps] = useState(exercise.reps)
  const [localWeight, setLocalWeight] = useState(exercise.weight ?? 0)

  const handleRepsChange = (value: number) => {
    setLocalReps(value)
    onUpdateExercise({ ...exercise, reps: value })
  }

  const handleWeightChange = (value: number) => {
    setLocalWeight(value)
    onUpdateExercise({ ...exercise, weight: value })
  }

  const handleInputFocus = (e: React.FocusEvent<HTMLInputElement>) => {
    e.currentTarget.style.borderColor = '#4F8EF7'
  }

  const handleInputBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    e.currentTarget.style.borderColor = '#E2E8F0'
  }

  return (
    <div style={styles.panel}>
      {/* Header */}
      <div style={styles.header}>
        <div style={styles.nameRow}>
          <span style={styles.name}>{exercise.name}</span>
          <span style={styles.statusBadge(exercise.completed)}>
            {exercise.completed ? '已完成' : '进行中'}
          </span>
        </div>
        <div
          style={styles.completeCheckbox}
          onClick={() => onComplete(exercise.id)}
        >
          <div style={styles.checkbox(exercise.completed)}>
            {exercise.completed && (
              <span style={{ color: '#FFFFFF', fontSize: '12px', fontWeight: 700 }}>✓</span>
            )}
          </div>
          完成
        </div>
      </div>

      {/* Image */}
      <div style={styles.section}>
        <ExerciseImage
          src={exercise.imageUrl}
          alt={exercise.name}
          fallbackIcon="💪"
          fallbackText={exercise.name}
        />
      </div>

      {/* Description */}
      {exercise.description && (
        <div style={styles.section}>
          <div style={styles.sectionTitle}>动作讲解</div>
          <div style={styles.description}>{exercise.description}</div>
        </div>
      )}

      {/* Editable Inputs */}
      <div style={styles.section}>
        <div style={styles.sectionTitle}>训练参数</div>
        <div style={styles.inputRow}>
          <div style={styles.inputGroup}>
            <span style={styles.inputLabel}>每组次数</span>
            <input
              type="number"
              style={styles.input}
              value={localReps}
              onChange={(e) => handleRepsChange(parseInt(e.target.value, 10) || 0)}
              onFocus={handleInputFocus}
              onBlur={handleInputBlur}
              min={1}
            />
          </div>
          <div style={styles.inputGroup}>
            <span style={styles.inputLabel}>重量 (kg)</span>
            <input
              type="number"
              style={styles.input}
              value={localWeight}
              onChange={(e) => handleWeightChange(parseFloat(e.target.value) || 0)}
              onFocus={handleInputFocus}
              onBlur={handleInputBlur}
              min={0}
              step={0.5}
            />
          </div>
        </div>
      </div>

      {/* Notes */}
      {exercise.notes && (
        <div style={styles.section}>
          <div style={styles.notesBox}>
            <div style={styles.notesTitle}>⚠️ 注意事项</div>
            <div>{exercise.notes}</div>
          </div>
        </div>
      )}

      {/* Set Counter */}
      <div style={styles.section}>
        <SetCounter
          totalSets={exercise.sets}
          currentSet={exercise.currentSet}
          reps={localReps}
          weight={localWeight}
          onToggleSet={(setIndex) => onToggleSet(exercise.id, setIndex)}
          onUpdateSetData={(r, w) => {
            handleRepsChange(r)
            handleWeightChange(w)
          }}
        />
      </div>
    </div>
  )
}
