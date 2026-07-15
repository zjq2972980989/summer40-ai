'use client'

const styles = {
  container: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
  },
  track: {
    flex: 1,
    height: '8px',
    background: '#F1F5F9',
    borderRadius: '4px',
    overflow: 'hidden',
    position: 'relative' as const,
  },
  fill: (percent: number, fromColor: string, toColor: string) => ({
    height: '100%',
    width: `${Math.min(percent, 100)}%`,
    borderRadius: '4px',
    background: `linear-gradient(90deg, ${fromColor}, ${toColor})`,
    transition: 'width 0.6s ease',
    minWidth: percent > 0 ? '4px' : '0',
  }),
  label: {
    fontSize: '13px',
    fontWeight: 600,
    color: '#64748B',
    minWidth: '38px',
    textAlign: 'right' as const,
    fontVariantNumeric: 'tabular-nums' as const,
  },
}

interface ProgressBarProps {
  percent: number
  fromColor?: string
  toColor?: string
  showLabel?: boolean
  height?: number
}

export default function ProgressBar({
  percent,
  fromColor = '#4F8EF7',
  toColor = '#5FD3B3',
  showLabel = true,
  height = 8,
}: ProgressBarProps) {
  const clampedPercent = Math.min(Math.max(percent, 0), 100)

  return (
    <div style={styles.container}>
      <div style={{ ...styles.track, height: `${height}px` }}>
        <div style={styles.fill(clampedPercent, fromColor, toColor)} />
      </div>
      {showLabel && (
        <span style={styles.label}>{Math.round(clampedPercent)}%</span>
      )}
    </div>
  )
}
