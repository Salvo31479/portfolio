import styles from './Navbar.module.css'

// Все переводы прямо здесь
const translations = {
  ru: {
    about: 'Обо мне',
    work: 'Работы', 
    skills: 'Навыки',
    contact: 'Контакты',
  },
  en: {
    about: 'About',
    work: 'Work',
    skills: 'Skills', 
    contact: 'Contact',
  }
}

export default function Navbar({ lang, setLang }) {
  const t = translations[lang]

  return (
    <nav className={styles.nav}>
      <div className={styles.logo}>
        dev<span className={styles.logoAccent}>.portfolio</span>
      </div>

      <ul className={styles.links}>
        <li><a href="#about" className={styles.link}>{t.about}</a></li>
        <li><a href="#work" className={styles.link}>{t.work}</a></li>
        <li><a href="#skills" className={styles.link}>{t.skills}</a></li>
        <li><a href="#contact" className={styles.link}>{t.contact}</a></li>
      </ul>

      <button
        className={styles.langBtn}
        onClick={() => setLang(lang === 'ru' ? 'en' : 'ru')}
      >
        {lang === 'ru' ? 'EN' : 'RU'}
      </button>
    </nav>
  )
}