import { siteContent } from '../../config/siteContent'
import { SectionLabel } from '../ui/SectionLabel'
import { SectionHeading } from '../ui/SectionHeading'
import { MapPlaceholder } from '../ui/MapPlaceholder'
import styles from './CoverageSection.module.css'

export function CoverageSection() {
  const { coverage } = siteContent

  return (
    <section className={`section-dark ${styles.section}`} id={coverage.id}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.content}>
          <SectionLabel>{coverage.label}</SectionLabel>
          <SectionHeading
            lines={coverage.title}
            highlightLine={coverage.highlightLine}
          />
          <p className={styles.description}>{coverage.description}</p>

          <ul className={styles.statesGrid}>
            {coverage.states.map((state) => (
              <li key={state} className={styles.stateItem}>
                <span className={styles.stateDot} aria-hidden="true" />
                {state}
              </li>
            ))}
          </ul>

          <p className={styles.expansionNote}>{coverage.expansionNote}</p>
        </div>

        <div className={styles.mapCol}>
          <MapPlaceholder text={coverage.mapPlaceholderText} />
        </div>
      </div>
    </section>
  )
}
