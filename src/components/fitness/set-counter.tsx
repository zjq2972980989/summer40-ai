'use client'

const styles = {
  container: {
    background: '#F8FAFC',
    borderRadius: '14px',
    padding: '20px',
    border: '1px solid #EFF3F7',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '16px',
  },
  title: {
    fontSize: '14px',
    fontWeight: 600,
    color: '#1E293B',
  },
  progress: {
    fontSize: '13px',
    color: '#94A3B8',
    fontWeight: 500,
  },
  setGrid: {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '8px',
    marginBottom: '16px',
  },
  setRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '10px 12px',
    background: '#FFFFFF',
    borderRadius: '10px',
    border: '1px solid #F1F5F9',
    transition: 'all 0.2s ease',
  },
  setRowDone: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '10px 12px',
    background: '#ECFDF5',
    borderRadius: '10px',
    border: '1px solid #D1FAE5',
    transition: 'all 0.2s ease',
  },
  setNumber: {
    width: '28px',
    height: '28px',
    borderRadius: '50%',
    background: '#F1F5F9',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '12px',
    fontWeight: 700,
    color: '#64748B',
    flexShrink: 0,
  },
  setNumberDone: {
    width: '28px',
    height: '28px',
    borderRadius: '50%',
    background: '#5FD3B3',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '12px',
    fontWeight: 700,
    color: '#FFFFFF',
    flexShrink: 0,
  },
  setInfo: {
    flex: 1,
    display: 'flex',
    gap: '16px',
    fontSize: '13px',
    color: '#64748B',
  },
  setInfoItem: {
    display: 'flex',
    gap: '4px',
    alignItems: 'center',
  },
  setInfoValue: {
    fontWeight: 600,
    color: '#1E293B',
  },
  checkbox: (done: boolean) => ({
    width: '24px',
    height: '24px',
    borderRadius: '50%',
    border: `2px solid ${done ? '#5FD3B3' : '#CBD5E1'}`,
    background: done ? '#5FD3B3' : 'transparent',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    transition: 'all 0.2s ease',
  }),
  checkmark: {
    color: '#FFFFFF',
    fontSize: '12px',
    fontWeight: 700,
  },
  summary: {
    display: 'flex',
    justifyContent: 'space-around',
    padding: '12px',
    background: '#FFFFFF',
    borderRadius: '10px',
    border: '1px solid #F1F5F9',
  },
  summaryItem: {
    textAlign: 'center' as const,
  },
  summaryValue: {
    fontSize: '20px',
    fontWeight: 700,
    color: '#1E293B',
  },
  summaryLabel: {
    fontSize: '11px',
    color: '#94A3B8',
    marginTop: '2px',
  },
}

interface SetCounterProps {
  totalSets: number
  currentSet: number
  reps: number
  weight: number
  onToggleSet: (setIndex: number) => void
  onUpdateSetData: (reps: number, weight: number) => void
}

export default function SetCounter({
  totalSets,
  currentSet,
  reps,
  weight,
  onToggleSet,
  onUpdateSetData,
}: SetCounterProps) {
  const completedReps = reps * currentSet
  const completedWeight = weight * currentSet

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <span style={styles.title}>组数记录</span>
        <span style={styles.progress}>{currentSet} / {totalSets} 组</span>
      </div>

      <div style={styles.setGrid}>
        {Array.from({ length: totalSets }, (_, i) => {
          const done = i < currentSet
          return (
            <div
              key={i}
              style={done ? styles.setRowDone : styles.setRow}
              onMouseEnter={(e) => {
                if (!done) {
                  e.currentTarget.style.borderColor = '#4F8EF7'
                  e.currentTarget.style.background = '#EFF6FF'
                }
              }}
              onMouseLeave={(e) => {
                if (!done) {
                  e.currentTarget.style.borderColor = '#F1F5F9'
                  e.currentTarget.style.background = '#FFFFFF'
                }
              }}
            >
              <div style={done ? styles.setNumberDone : styles.setNumber}>
                {done ? '✓' : i + 1}
              </div>
              <div style={styles.setInfo}>
                <span style={styles.setInfoItem}>
                  次数 <span style={styles.setInfoValue}>{reps}</span>
                </span>
                {weight > 0 && (
                  <span style={styles.setInfoItem}>
                    重量 <span style={styles.setInfoValue}>{weight}kg</span>
                  </span>
                )}
              </div>
              <div
                style={styles.checkbox(done)}
                onClick={() => onToggleSet(i)}
                role="checkbox"
                aria-checked={done}
                tabIndex={0}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') onToggleSet(i) }}
              >
                {done && <span style={styles.checkmark}>✓</span>}
              </div>
            </div>
          )
        })}
      </div>

      <div style={styles.summary}>
        <div style={styles.summaryItem}>
          <div style={styles.summaryValue}>{completedReps}</div>
          <div style={styles.summaryLabel}>总次数</div>
        </div>
        {weight > 0 && (
          <div style={styles.summaryItem}>
            <div style={styles.summaryValue}>{completedWeight}kg</div>
            <div style={styles.summaryLabel}>总重量</div>
          </div>
        )}
        <div style={styles.summaryItem}>
          <div style={styles.summaryValue}>{currentSet}/{totalSets}</div>
          <div style={styles.summaryLabel}>完成组数</div>
        </div>
      </div>
    </div>
  )
}
