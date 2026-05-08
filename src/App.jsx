import { useEffect, useState } from 'react'
import AppLayout from './components/AppLayout'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Labs from './components/Labs'
import Education from './components/Education'
import Certifications from './components/Certifications'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { profile } from './data/portfolioData'

function App() {
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem('theme')
    return saved ? saved === 'dark' : true
  })

  useEffect(() => {
    // Keep the HTML class in sync for Tailwind dark mode.
    document.documentElement.classList.toggle('dark', isDark)
    localStorage.setItem('theme', isDark ? 'dark' : 'light')
  }, [isDark])

  return (
    <AppLayout>
      <Navbar isDark={isDark} onToggle={() => setIsDark((prev) => !prev)} />
      <main className="mx-auto w-full max-w-6xl space-y-20 px-6 pb-16 pt-12">
        <Hero profile={profile} />
        <About />
        <Skills />
        <Projects />
        <Labs />
        <Education />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </AppLayout>
  )
}

export default App
