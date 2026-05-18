import styles from './About.module.css'

const stats = [
  { num: '3+',  label: 'Years exp.' },
  { num: '20+', label: 'Projects'   },
  { num: '10+', label: 'Clients'    },
]

export default function About() {
  return (
    <section id="about" className={styles.section}>
      <div className={styles.label}></div>
      <div className={styles.title}>About</div>
      <div className={styles.grid}>

        <div className={styles.photoWrap}>
          <img src="/image.png" alt="Лявант" className={styles.photo} />
          <div className={styles.photoOverlay} />
        </div>

        <div>
          <h2 className={styles.name}>Лявант</h2>
          <div className={styles.role}>Frontend Developer & UI Designer</div>
          <p className={styles.bio}>
            Привет! Я начинающий фронтенд разработчик 
            Люблю создавать красивые и быстрые интерфейсы.
          </p>
          <p className={styles.bio}>
            Работаю с React, TypeScript, Figma. Слежу за трендами в UI/UX.
          </p>
          <div className={styles.stats}>
            {stats.map(s => (
              <div key={s.label}>
                <div className={styles.statNum}>{s.num}</div>
                <div className={styles.statLabel}>{s.label}</div>
              </div>
            ))}
          </div>
          <a href="/cv.pdf" className={styles.btn} download>Download CV ↓</a>
        </div>

      </div>
    </section>
  )
}