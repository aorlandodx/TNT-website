import styles from './SectionLabel.module.css'

interface SectionLabelProps {
  children: string
}

export function SectionLabel({ children }: SectionLabelProps) {
  return (
    <div className={styles.label}>
      <span className={styles.line} aria-hidden="true" />
      <span className={styles.text}>{children}</span>
    </div>
  )
}
