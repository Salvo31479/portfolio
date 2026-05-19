import styles from './Contacts.module.css'

const socials = [
  { label: 'LinkedIn',  icon: 'in', href: '#' },
  { label: 'GitHub',    icon: '⌥',  href: '#' },
  { label: 'Telegram',  icon: '✈',  href: '@obladaet590' },
  { label: 'Email',     icon: '✉',  href: 'mailto:salvowinch@gmail.com' },
  { label: 'Instagram', icon: '◎',  href: '#' },
]

export default function Contacts() {
  return (
    <section id="contact" className={styles.section}>
      <div className={styles.inner}>

        <div className={styles.left}>
          <div className={styles.label}>т</div>
          <h2 className={styles.name}>Твоё Имя</h2>
          <div className={styles.role}>Frontend Developer</div>
          <p className={styles.desc}>
            Открыт к новым проектам и сотрудничеству.
            Напиши мне — отвечу быстро.
          </p>
          <a href="/cv.pdf" className={styles.cvBtn} download>Download CV ↓</a>
        </div>

        <div className={styles.right}>
          <div className={styles.socialsTitle}>Find me on</div>
          <div className={styles.links}>
            {socials.map(s => (
              <a key={s.label} href={s.href} className={styles.btn} target="_blank" rel="noreferrer">
                <span className={styles.btnIcon}>{s.icon}</span>
                {s.label}
              </a>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}