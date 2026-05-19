import { useState } from 'react'
import projects from '../data/projects'
import styles from './Projects.module.css'

function ProjectCard({ project }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const [hovered, setHovered] = useState(false)
  const [loaded, setLoaded] = useState(false)

  function handleMouseMove(e) {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientY - rect.top) / rect.height - 0.5) * -16
    const y = ((e.clientX - rect.left) / rect.width - 0.5) * 16
    setTilt({ x, y })
  }

  return (
  <a
      href={project.link}
      target="_blank"
      rel="noreferrer"
      className={`${styles.card} ${hovered ? styles.cardHovered : ''}`}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => {
        setTilt({ x: 0, y: 0 })
        setHovered(false)
      }}
      style={{
        transform: `perspective(800px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) translateZ(${hovered ? 10 : 0}px)`,
        transition: hovered ? 'transform 0.08s ease' : 'transform 0.5s ease',
      }}
    >
      <div className={styles.cardImg}>
        {!loaded && (
          <div className={styles.loader}>
            <div className={styles.loaderDot} />
          </div>
        )}
        <iframe
          src={project.preview}
          title={project.title}
          className={styles.iframe}
          onLoad={() => setLoaded(true)}
          style={{ pointerEvents: 'none' }}
          tabIndex={-1}
          loading="lazy"
          sandbox="allow-scripts allow-same-origin"
        />
        <div className={styles.iframeOverlay} />
      </div>

      <div className={styles.cardBody}>
        <div className={styles.cardTag}>{project.tag}</div>
        <div className={styles.cardTitle}>{project.title}</div>
        <div className={styles.cardDesc}>{project.desc}</div>
      </div>

      <div className={`${styles.cardArrow} ${hovered ? styles.cardArrowVisible : ''}`}>
        ↗
      </div>
    </a>
  )
}

export default function Projects() {
  return (
    <section id="work" className={styles.section}>
      <div className={styles.label}>// selected work</div>
      <div className={styles.title}>Projects</div>
      <div className={styles.grid}>
        {projects.map(project => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  )
}