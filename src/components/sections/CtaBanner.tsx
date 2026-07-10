import { siteContent } from '../../config/siteContent'
import { Button } from '../ui/Button'
import styles from './CtaBanner.module.css'

export function CtaBanner() {
  const { cta } = siteContent

  return (
    <section className={styles.banner} aria-label="Llamada a la acción">
      <div className={`container ${styles.inner}`}>
        <h2 className={styles.title}>{cta.title}</h2>
        <p className={styles.description}>{cta.description}</p>
        <Button variant="secondary" size="lg" disabled icon={<span>→</span>}>
          {cta.buttonLabel}
        </Button>
      </div>
    </section>
  )
}
