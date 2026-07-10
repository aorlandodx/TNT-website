import { siteContent } from '../../config/siteContent'
import { Logo } from '../ui/Logo'
import { Button } from '../ui/Button'
import styles from './Footer.module.css'

export function Footer() {
  const { footer, brand } = siteContent

  const scrollToContact = () => {
    document.querySelector('#contacto-info')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className={styles.footer} id={footer.id}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.brandCol}>
          <div className={styles.brandBlock}>
            <Logo src={brand.logoFooterSrc} size="footer" />
            <p className={styles.description}>{footer.description}</p>
          </div>
        </div>

        <div className={styles.col} id="contacto-info">
          <h3 className={styles.colTitle}>CONTACTO</h3>
          <ul className={styles.contactList}>
            {footer.contact.phones.map((phone) => (
              <li key={phone} className={styles.contactItem}>
                <span className={styles.contactIcon} aria-hidden="true">📞</span>
                <span>{phone}</span>
              </li>
            ))}
            <li className={styles.contactItem}>
              <span className={styles.contactIcon} aria-hidden="true">✉️</span>
              <span>{footer.contact.email}</span>
            </li>
            <li className={styles.contactItem}>
              <span className={styles.contactIcon} aria-hidden="true">📍</span>
              <span>{footer.contact.address}</span>
            </li>
          </ul>
        </div>

        <div className={styles.col}>
          <h3 className={styles.colTitle}>{footer.contactCta.title}</h3>
          <p className={styles.ctaDescription}>{footer.contactCta.description}</p>
          <Button onClick={scrollToContact} icon={<span>→</span>}>
            {footer.contactCta.buttonLabel}
          </Button>
        </div>
      </div>

      <div className={styles.bottomBar}>
        <div className={`container ${styles.bottomInner}`}>
          <span className={styles.copyright}>{footer.copyright}</span>
          <nav className={styles.legalNav} aria-label="Legal">
            {footer.legalLinks.map((link) => (
              <a key={link.label} href={link.href} className={styles.legalLink}>
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  )
}
