'use client'

import type { ResourceType } from '../types'

const styles = {
  link: (bg: string) => ({
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    padding: '12px 20px',
    borderRadius: '12px',
    fontSize: '14px',
    fontWeight: 600,
    color: '#FFFFFF',
    background: bg,
    border: 'none',
    cursor: 'pointer',
    textDecoration: 'none',
    transition: 'all 0.2s ease',
    boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
  }),
  icon: {
    fontSize: '18px',
  },
}

interface ResourceLinkProps {
  type: ResourceType
  url: string
  label?: string
}

const resourceConfig: Record<ResourceType, { defaultLabel: string; icon: string; color: string }> = {
  bilibili: { defaultLabel: '去B站看课', icon: '▶', color: '#FB7299' },
  fenbi: { defaultLabel: '打开粉笔刷题', icon: '📱', color: '#4F8EF7' },
}

export default function ResourceLink({ type, url, label }: ResourceLinkProps) {
  const config = resourceConfig[type]

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      style={styles.link(config.color)}
      onMouseEnter={(e) => {
        e.currentTarget.style.opacity = '0.85'
        e.currentTarget.style.transform = 'translateY(-1px)'
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.opacity = '1'
        e.currentTarget.style.transform = 'translateY(0)'
      }}
    >
      <span style={styles.icon}>{config.icon}</span>
      {label ?? config.defaultLabel}
    </a>
  )
}
