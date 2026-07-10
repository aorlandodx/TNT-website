import type { ReactNode } from 'react'
import type { CompanyValue } from '../../config/siteContent'
import styles from './ValueBadge.module.css'

const icons: Record<CompanyValue['icon'], ReactNode> = {
  clock: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" strokeLinecap="round" />
    </svg>
  ),
  shield: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M12 3l7 3v6c0 4.5-3.5 7.5-7 9-3.5-1.5-7-4.5-7-9V6l7-3z" />
      <path d="M9 12l2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  star: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M12 3l2.4 5.5L20 9.5l-4.5 4 1.5 6L12 16.5 7 19.5l1.5-6L4 9.5l5.6-1L12 3z" />
    </svg>
  ),
}

interface ValueBadgeProps {
  value: CompanyValue
}

export function ValueBadge({ value }: ValueBadgeProps) {
  return (
    <div className={styles.item}>
      <span className={styles.iconWrap}>{icons[value.icon]}</span>
      <span className={styles.title}>{value.title}</span>
    </div>
  )
}
