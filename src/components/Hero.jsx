import styles from './Hero.module.css'

// Hero.jsx
const text = {
  ru: {
    badge: '✦ Открыт к работе',
    title: 'Создаю цифровые интерфейсы которые реально работают.',
    desc: 'Фронтенд разработчик...',
    btn1: 'Смотреть проекты',
    btn2: 'Скачать CV',
  },
  en: {
    badge: '✦ Available for work',
    title: 'Building digital experiences that actually work.',
    desc: 'Frontend developer...',
    btn1: 'View Projects',
    btn2: 'Download CV',
  }
}

export default function Hero({ lang }) {
  const t = text[lang]
  
  return (
    <section className={styles.section}>
      <div className={styles.tag}>{t.badge}</div>
      <h1 className={styles.title}>{t.title}</h1>
      <p className={styles.desc}>{t.desc}</p>
      ...
    </section>
  )
}