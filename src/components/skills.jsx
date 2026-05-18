import skills from '../data/skills'
import styles from './Skills.module.css'

export default function Skills() {
  return (
    <section id="skills" className={styles.section}>
      <div className={styles.divider} />
      <div className={styles.label}></div>
      <div className={styles.title}>Skills</div>
      <div className={styles.grid}>
        {skills.map(skill => (
          <div key={skill.id} className={styles.card}>
            <div className={styles.icon}>{skill.icon}</div>
            <div className={styles.name}>{skill.name}</div>
            <div className={styles.sublabel}>{skill.label}</div>
            <div className={styles.barBg}>
              <div className={styles.barFill} style={{ width: `${skill.level}%` }} />
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}