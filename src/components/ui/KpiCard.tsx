import type { KpiItem } from '../../config/siteContent'
import styles from './KpiCard.module.css'

interface KpiCardProps {
  item: KpiItem
}

export function KpiCard({ item }: KpiCardProps) {
  return (
    <div className={styles.card}>
      <span className={styles.value}>{item.value}</span>
      <span className={styles.label}>{item.label}</span>
    </div>
  )
}
