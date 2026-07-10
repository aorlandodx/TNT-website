import { siteContent } from '../../config/siteContent'
import { Button } from '../ui/Button'
import styles from './HeroSection.module.css'

import heroImage from '../../assets/images/hero.jpg'

export function HeroSection() {
  const { hero } = siteContent

  const scrollTo = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className={styles.hero} id="inicio">
      <img
        src={heroImage}
        alt="Camión de carga en carretera"
        className={styles.bgImage}
      />
      <div className={styles.overlay} />

      <div className={styles.content}>
        <div className={styles.textBlock}>
          <div className={styles.label}>
            <span className={styles.labelLine} />
            <span>{hero.label}</span>
          </div>

          <h1 className={styles.title}>
            {hero.title.map((line) => (
              <span key={line} className={styles.titleLine}>
                {line.includes(hero.highlightWord) ? (
                  <>
                    {line.replace(hero.highlightWord, '')}
                    <span className={styles.highlight}>{hero.highlightWord}</span>
                  </>
                ) : (
                  line
                )}
              </span>
            ))}
          </h1>

          <p className={styles.description}>{hero.description}</p>

          <div className={styles.actions}>
            <Button size="lg" disabled>
              {hero.primaryCta}
            </Button>
            <Button
              variant="outline-white"
              size="lg"
              onClick={() => scrollTo('#nosotros')}
            >
              {hero.secondaryCta}
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
