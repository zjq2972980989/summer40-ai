'use client'

import { useState } from 'react'

const styles = {
  container: {
    position: 'relative' as const,
    width: '100%',
    maxWidth: '320px',
    borderRadius: '14px',
    overflow: 'hidden',
    background: '#F1F5F9',
    aspectRatio: '4 / 3',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  placeholder: {
    display: 'flex',
    flexDirection: 'column' as const,
    alignItems: 'center',
    gap: '8px',
    color: '#94A3B8',
  },
  placeholderIcon: {
    fontSize: '40px',
  },
  placeholderText: {
    fontSize: '13px',
    fontWeight: 500,
  },
  placeholderSubtext: {
    fontSize: '11px',
    color: '#CBD5E1',
  },
  img: {
    width: '100%',
    height: '100%',
    objectFit: 'cover' as const,
    display: 'block',
  },
  loadingOverlay: {
    position: 'absolute' as const,
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'rgba(248, 250, 252, 0.9)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1,
  },
  spinner: {
    width: '28px',
    height: '28px',
    border: '3px solid #E2E8F0',
    borderTopColor: '#4F8EF7',
    borderRadius: '50%',
    animation: 'exercise-img-spin 0.8s linear infinite',
  },
  errorOverlay: {
    position: 'absolute' as const,
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: '#FEF2F2',
    display: 'flex',
    flexDirection: 'column' as const,
    alignItems: 'center',
    justifyContent: 'center',
    gap: '6px',
    zIndex: 1,
    color: '#EF4444',
    fontSize: '13px',
  },
  style: `
    @keyframes exercise-img-spin {
      to { transform: rotate(360deg); }
    }
  `,
}

interface ExerciseImageProps {
  src?: string
  alt?: string
  fallbackIcon?: string
  fallbackText?: string
}

export default function ExerciseImage({
  src,
  alt = '动作演示',
  fallbackIcon = '🏋️',
  fallbackText = '动作演示图片',
}: ExerciseImageProps) {
  const [loading, setLoading] = useState(!!src)
  const [error, setError] = useState(false)

  // No source → show placeholder
  if (!src || error) {
    return (
      <div style={styles.container}>
        <style>{styles.style}</style>
        <div style={styles.placeholder}>
          <div style={styles.placeholderIcon}>{fallbackIcon}</div>
          <div style={styles.placeholderText}>{fallbackText}</div>
          <div style={styles.placeholderSubtext}>320 x 240</div>
        </div>
        {error && (
          <div style={styles.errorOverlay}>
            <span>⚠️</span>
            <span>加载失败</span>
          </div>
        )}
      </div>
    )
  }

  return (
    <div style={styles.container}>
      <style>{styles.style}</style>
      {loading && (
        <div style={styles.loadingOverlay}>
          <div style={styles.spinner} />
        </div>
      )}
      <img
        src={src}
        alt={alt}
        style={{
          ...styles.img,
          opacity: loading ? 0 : 1,
          transition: 'opacity 0.3s ease',
        }}
        onLoad={() => setLoading(false)}
        onError={() => {
          setLoading(false)
          setError(true)
        }}
      />
    </div>
  )
}
