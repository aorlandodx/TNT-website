import type { Testimonial } from '../../config/siteContent'
import { StarRating } from './StarRating'
import styles from './TestimonialCard.module.css'

interface TestimonialCardProps {
  testimonial: Testimonial
}

export function TestimonialCard({ testimonial }: TestimonialCardProps) {
  return (
    <article className={styles.card}>
      <span className={styles.quoteIcon} aria-hidden="true">
        "
      </span>
      <StarRating rating={testimonial.rating} />
      <blockquote className={styles.quote}>{testimonial.quote}</blockquote>
      <footer className={styles.footer}>
        <cite className={styles.author}>{testimonial.author}</cite>
        <span className={styles.role}>{testimonial.role}</span>
      </footer>
    </article>
  )
}
