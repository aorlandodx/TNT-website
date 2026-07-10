import { Fragment } from 'react'
import { siteContent } from '../../config/siteContent'
import { SectionLabel } from '../ui/SectionLabel'
import { SectionHeading } from '../ui/SectionHeading'
import { ValueBadge } from '../ui/ValueBadge'
import styles from './AboutSection.module.css'

import aboutImage from '../../assets/images/about.jpg'

export function AboutSection() {
  const { about, brand, values } = siteContent

  return (
    <section className={`section-dark ${styles.section}`} id={about.id}>
      <div className={`container ${styles.wrapper}`}>
        <div className={styles.topRow}>
          <div className={styles.imageWrap}>
            <img
              src={aboutImage}
              alt="Equipo y operaciones de TNT"
              className={styles.image}
            />
          </div>

          <div className={styles.content}>
            <SectionLabel>{about.label}</SectionLabel>
            <SectionHeading
              lines={about.title}
              highlightLine={about.highlightLine}
            />

            <div className={styles.paragraphs}>
              {about.paragraphs.map((p) => (
                <p key={p.slice(0, 40)} className={styles.paragraph}>
                  {p}
                </p>
              ))}
            </div>
          </div>
        </div>

        <div className={styles.legacy}>
          <div className={styles.legacyHeading}>
            <span className={styles.legacyYearBg} aria-hidden="true">
              {brand.foundedYear}
            </span>
            <p className={styles.legacyText}>
              {about.sinceLabel}{' '}
              <span className={styles.legacyHighlight}>{brand.foundedYear}</span>
            </p>
          </div>

          <div className={styles.valuesRow} aria-label="Nuestros valores">
            {values.map((value, index) => (
              <Fragment key={value.id}>
                {index > 0 && (
                  <span className={styles.divider} aria-hidden="true" />
                )}
                <ValueBadge value={value} />
              </Fragment>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
