import styles from './StarRating.module.css'

interface StarRatingProps {
  rating: number
  max?: number
}

export function StarRating({ rating, max = 5 }: StarRatingProps) {
  return (
    <div className={styles.rating} aria-label={`${rating} de ${max} estrellas`}>
      {Array.from({ length: max }, (_, i) => (
        <span key={i} className={i < rating ? styles.filled : styles.empty}>
          ★
        </span>
      ))}
    </div>
  )
}
