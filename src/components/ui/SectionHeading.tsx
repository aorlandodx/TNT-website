import styles from './SectionHeading.module.css'

interface SectionHeadingProps {
  lines: readonly string[]
  highlightLine?: string
  align?: 'left' | 'center'
}

export function SectionHeading({
  lines,
  highlightLine,
  align = 'left',
}: SectionHeadingProps) {
  return (
    <h2 className={`${styles.heading} ${styles[align]}`}>
      {lines.map((line) => (
        <span key={line} className={styles.line}>
          {highlightLine && line === highlightLine ? (
            <span className={styles.highlight}>{line}</span>
          ) : (
            line
          )}
        </span>
      ))}
    </h2>
  )
}
