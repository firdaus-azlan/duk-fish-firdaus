import { Menu, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { profile } from '../data/profile'

const links = [
  ['Home', '#home'],
  ['About', '#about'],
  ['Experience', '#experience'],
  ['Projects', '#projects'],
  ['Skills', '#skills'],
  ['Contact', '#contact'],
]

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')
  const [scrolled, setScrolled] = useState(false)
  const scrollingTo = useRef<string | null>(null)
  const headerRef = useRef<HTMLElement>(null)
  const progressRef = useRef<HTMLDivElement>(null)

  const close = () => setOpen(false)

  const navigate = (href: string) => {
    const id = href.slice(1)
    scrollingTo.current = id
    setActive(id)
    close()
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    window.history.replaceState(null, '', href)
    window.setTimeout(() => {
      scrollingTo.current = null
    }, 900)
  }

  useEffect(() => {
    const sections = links
      .map(([, href]) => document.querySelector(href))
      .filter(Boolean) as Element[]

    let frameId = 0

    const updateScrollState = () => {
      frameId = 0
      const scrollY = window.scrollY
      setScrolled(scrollY > 20)

      if (progressRef.current) {
        const scrollable = document.documentElement.scrollHeight - window.innerHeight
        const ratio = scrollable > 0 ? Math.min(1, Math.max(0, scrollY / scrollable)) : 0
        progressRef.current.style.transform = `scaleX(${ratio.toFixed(4)})`
      }

      if (scrollingTo.current) return
      const marker = scrollY + 110
      let current = 'home'
      sections.forEach((section) => {
        if (section.getBoundingClientRect().top + scrollY <= marker) {
          current = section.id
        }
      })
      setActive(current)
    }

    const onScroll = () => {
      if (!frameId) frameId = requestAnimationFrame(updateScrollState)
    }

    updateScrollState()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      if (frameId) cancelAnimationFrame(frameId)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  useEffect(() => {
    if (!open) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }

    const handlePointerDown = (event: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    document.addEventListener('pointerdown', handlePointerDown)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.removeEventListener('pointerdown', handlePointerDown)
    }
  }, [open])

  return (
    <header className={`nav-wrap ${scrolled ? 'is-scrolled' : ''}`} ref={headerRef}>
      <nav className="nav container" aria-label="Main navigation">
        <a
          className="brand"
          href="#home"
          onClick={(event) => {
            event.preventDefault()
            navigate('#home')
          }}
          aria-label={`${profile.name} home`}
        >
          <img
            className="brand-mark"
            src="./logo-mark.png"
            width={28}
            height={28}
            alt="Firdaus Azlan logo"
          />
          <span>{profile.name}</span>
        </a>
        <div className="nav-links">
          {links.map(([label, href]) => (
            <a
              className={active === href.slice(1) ? 'is-active' : ''}
              href={href}
              onClick={(event) => {
                event.preventDefault()
                navigate(href)
              }}
              key={href}
            >
              {label}
            </a>
          ))}
        </div>
        <a
          className="nav-contact"
          href="#contact"
          onClick={(event) => {
            event.preventDefault()
            navigate('#contact')
          }}
        >
          Let’s talk
        </a>
        <button
          type="button"
          className="menu-button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          aria-label="Toggle navigation menu"
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </nav>
      <div className="scroll-progress-track" aria-hidden="true">
        <div className="scroll-progress-bar" ref={progressRef} />
      </div>
      {open && (
        <div id="mobile-navigation" className="mobile-menu">
          {links.map(([label, href]) => (
            <a
              className={active === href.slice(1) ? 'is-active' : ''}
              href={href}
              onClick={(event) => {
                event.preventDefault()
                navigate(href)
              }}
              key={href}
            >
              {label}
            </a>
          ))}
        </div>
      )}
    </header>
  )
}
