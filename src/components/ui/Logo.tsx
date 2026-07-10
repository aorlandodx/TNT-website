import styles from './Logo.module.css'

interface LogoProps {
  src?: string | null
  alt?: string
  size?: 'sm' | 'md' | 'lg' | 'footer'
}

export function Logo({ src, alt = 'TNT Logo', size = 'md' }: LogoProps) {
  if (src) {
    return <img src={src} alt={alt} className={`${styles.logo} ${styles[size]}`} />
  }

  return (
    <div className={`${styles.placeholder} ${styles[size]}`} aria-label={alt}>
      <span className={styles.placeholderText}>TNT</span>
    </div>
  )
}
