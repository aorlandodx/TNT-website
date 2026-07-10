import styles from './MapPlaceholder.module.css'

interface MapPlaceholderProps {
  text: string
}

export function MapPlaceholder({ text }: MapPlaceholderProps) {
  return (
    <div className={styles.placeholder} role="img" aria-label={text}>
      <div className={styles.inner}>
        <svg
          className={styles.icon}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
          aria-hidden="true"
        >
          <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
          <circle cx="12" cy="9" r="2.5" />
        </svg>
        <p className={styles.text}>{text}</p>
        <span className={styles.badge}>Google Maps — Próximamente</span>
      </div>
    </div>
  )
}
