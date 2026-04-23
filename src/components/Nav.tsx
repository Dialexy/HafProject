import { type JSX, useState, useEffect, useRef } from 'react'
import { navLinks } from '../data/content'
import styles from './Nav.module.css'

export default function Nav(): JSX.Element {
  const [activeHref, setActiveHref] = useState<string>('')
  const [menuOpen, setMenuOpen] = useState<boolean>(false)
  const observerRef = useRef<IntersectionObserver | null>(null)

  useEffect(() => {
    const sectionIds = navLinks.map((l) => l.href.replace('#', ''))
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)

    const visibilityMap = new Map<string, number>()

    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          visibilityMap.set(entry.target.id, entry.intersectionRatio)
        })
        let maxRatio = 0
        let mostVisible = ''
        visibilityMap.forEach((ratio, id) => {
          if (ratio > maxRatio) {
            maxRatio = ratio
            mostVisible = id
          }
        })
        if (mostVisible) setActiveHref(`#${mostVisible}`)
      },
      { threshold: Array.from({ length: 21 }, (_, i) => i * 0.05) }
    )

    sections.forEach((el) => observerRef.current!.observe(el))
    return () => observerRef.current?.disconnect()
  }, [])

  const handleLinkClick = (href: string) => {
    setMenuOpen(false)
    const id = href.replace('#', '')
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <nav className={styles.nav}>
      <div className={styles.logo}>
        Active<span className={styles.logoAccent}>Minds</span>
      </div>
      <button
        className={styles.hamburger}
        aria-label="Toggle navigation"
        onClick={() => setMenuOpen((o) => !o)}
      >
        <span className={styles.bar} />
        <span className={styles.bar} />
        <span className={styles.bar} />
      </button>
      <ul className={`${styles.links} ${menuOpen ? styles.open : ''}`}>
        {navLinks.map((link) => (
          <li key={link.href}>
            <a
              href={link.href}
              className={`${styles.link} ${activeHref === link.href ? styles.active : ''}`}
              onClick={(e) => {
                e.preventDefault()
                handleLinkClick(link.href)
              }}
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
