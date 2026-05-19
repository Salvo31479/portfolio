import { useState } from 'react'
import MatrixBackground from './components/MatrixBackground'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Contacts from './components/Contacts'
import './index.css'

export default function App() {
  const [lang, setLang] = useState('ru')

  return (
    <>
      <MatrixBackground />
      <div style={{ position: 'relative', zIndex: 2 }}>
        <Navbar lang={lang} setLang={setLang} />
        <Hero lang={lang} />
        <About lang={lang} />
        <Projects lang={lang} />
        <Skills lang={lang} />
        <Contacts lang={lang} />
      </div>
    </>
  )
}