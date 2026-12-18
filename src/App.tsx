import { ArrowUp } from 'lucide-react'
import { useEffect, useState } from 'react'
import { About } from './components/About'
import { Approach } from './components/Approach'
import { Contact } from './components/Contact'
import { Experience } from './components/Experience'
import { Expertise } from './components/Expertise'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Modules } from './components/Modules'
import { Navbar } from './components/Navbar'
import { Projects } from './components/Projects'
import { ResumeModal } from './components/ResumeModal'
import { Skills } from './components/Skills'
import { profile } from './data/profile'

function App() {
  const [showBackToTop, setShowBackToTop] = useState(false)
  const [resumeOpen, setResumeOpen] = useState(false)

  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'))
    const show = (element: HTMLElement) => element.classList.add('is-visible')

    if (!('IntersectionObserver' in window)) {
      elements.forEach(show)
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            show(entry.target as HTMLElement)
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.05, rootMargin: '0px 0px -24px 0px' },
    )
    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const supportsFineHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const targets = Array.from(document.querySelectorAll<HTMLElement>('[data-tilt]'))
    const cleanups: Array<() => void> = []

    targets.forEach((el) => {
      const isHeroVisual = el.classList.contains('system-visual')
      if (!supportsFineHover && !isHeroVisual) return

      const maxDeg = Number(el.dataset.tilt) || 4
      let frameId = 0

      const updateTilt = (clientX: number, clientY: number) => {
        if (frameId) cancelAnimationFrame(frameId)
        frameId = requestAnimationFrame(() => {
          const rect = el.getBoundingClientRect()
          if (!rect.width || !rect.height) return
          const x = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width))
          const y = Math.min(1, Math.max(0, (clientY - rect.top) / rect.height))
          const ry = (x - 0.5) * 2 * maxDeg
          const rx = (0.5 - y) * 2 * maxDeg
          el.style.setProperty('--rx', `${rx.toFixed(2)}deg`)
          el.style.setProperty('--ry', `${ry.toFixed(2)}deg`)
          el.style.setProperty('--mx', `${(x * 100).toFixed(1)}%`)
          el.style.setProperty('--my', `${(y * 100).toFixed(1)}%`)
          el.classList.add('is-tilting')
        })
      }

      const handleMove = (event: PointerEvent) => {
        if (event.pointerType === 'touch' && !isHeroVisual) return
        updateTilt(event.clientX, event.clientY)
      }

      const handleLeave = () => {
        if (frameId) cancelAnimationFrame(frameId)
        el.style.setProperty('--rx', '0deg')
        el.style.setProperty('--ry', '0deg')
        el.classList.remove('is-tilting')
      }

      el.addEventListener('pointerdown', handleMove)
      el.addEventListener('pointermove', handleMove)
      el.addEventListener('pointerup', handleLeave)
      el.addEventListener('pointercancel', handleLeave)
      el.addEventListener('pointerleave', handleLeave)
      cleanups.push(() => {
        if (frameId) cancelAnimationFrame(frameId)
        el.removeEventListener('pointerdown', handleMove)
        el.removeEventListener('pointermove', handleMove)
        el.removeEventListener('pointerup', handleLeave)
        el.removeEventListener('pointercancel', handleLeave)
        el.removeEventListener('pointerleave', handleLeave)
      })
    })

    return () => cleanups.forEach((fn) => fn())
  }, [])

  useEffect(() => {
    const updateVisibility = () => setShowBackToTop(window.scrollY > 500)
    updateVisibility()
    window.addEventListener('scroll', updateVisibility, { passive: true })
    return () => window.removeEventListener('scroll', updateVisibility)
  }, [])

  const goToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })
  const resumeUrl = profile.resume && !profile.resume.startsWith('[') ? profile.resume : ''

  return (
    <>
      <Navbar />
      <main id="main-content">
        <Hero onPreviewResume={() => setResumeOpen(true)} />
        <About />
        <Expertise />
        <Modules />
        <Experience />
        <Projects />
        <Skills />
        <Approach />
        <Contact onPreviewResume={() => setResumeOpen(true)} />
      </main>
      <Footer />
      <button
        className={`back-to-top ${showBackToTop ? 'is-visible' : ''}`}
        type="button"
        onClick={goToTop}
        aria-label="Back to top"
        title="Back to top"
        aria-hidden={!showBackToTop}
        tabIndex={showBackToTop ? 0 : -1}
      >
        <ArrowUp size={18} aria-hidden="true" />
      </button>
      {resumeUrl && (
        <ResumeModal
          open={resumeOpen}
          resumeUrl={resumeUrl}
          onClose={() => setResumeOpen(false)}
        />
      )}
    </>
  )
}

export default App
