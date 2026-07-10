import { siteContent } from '../../config/siteContent'
import { SectionLabel } from '../ui/SectionLabel'
import { SectionHeading } from '../ui/SectionHeading'
import { TestimonialCard } from '../ui/TestimonialCard'
import styles from './TestimonialsSection.module.css'

export function TestimonialsSection() {
  const { testimonials } = siteContent

  return (
    <section className={`section-dark ${styles.section}`} id={testimonials.id}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.header}>
          <SectionLabel>{testimonials.label}</SectionLabel>
          <SectionHeading
            lines={testimonials.title}
            highlightLine={testimonials.highlightLine}
          />
        </div>

        <div className={styles.grid}>
          {testimonials.items.map((item) => (
            <TestimonialCard key={item.id} testimonial={item} />
          ))}
        </div>
      </div>
    </section>
  )
}
