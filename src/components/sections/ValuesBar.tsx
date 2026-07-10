import { siteContent } from '../../config/siteContent'
import { ValueCard } from '../ui/ValueCard'
import styles from './ValuesBar.module.css'

export function ValuesBar() {
  return (
    <section className={styles.bar} aria-label="Nuestros valores">
      <div className={`container ${styles.grid}`}>
        {siteContent.values.map((value) => (
          <ValueCard key={value.id} value={value} />
        ))}
      </div>
    </section>
  )
}
