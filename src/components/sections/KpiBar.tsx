import { siteContent } from '../../config/siteContent'
import { KpiCard } from '../ui/KpiCard'
import styles from './KpiBar.module.css'

export function KpiBar() {
  return (
    <section className={styles.bar} aria-label="Indicadores clave">
      <div className={`container ${styles.grid}`}>
        {siteContent.kpis.map((kpi) => (
          <KpiCard key={kpi.label} item={kpi} />
        ))}
      </div>
    </section>
  )
}
