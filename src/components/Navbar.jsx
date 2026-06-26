import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import styles from './Navbar.module.css'

const links = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar({ lenis }) {
  const navRef = useRef(null)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    gsap.from(navRef.current, { y: -80, opacity: 0, duration: 1, ease: 'expo.out', delay: 0.4 })
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (e, href) => {
    e.preventDefault()
    const el = document.querySelector(href)
    if (el && lenis?.current) lenis.current.scrollTo(el, { duration: 1.4 })
  }

  return (
    <nav ref={navRef} className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}>
      <div className={styles.inner}>
        <a href="/" className={styles.logo} onClick={e => scrollTo(e, '#hero')}>
          <span className={styles.logoText}>NR</span>
          <span className={styles.logoBadge}>S</span>
        </a>

        <ul className={styles.links}>
          {links.map((l, i) => (
            <li key={i}>
              <a href={l.href} className={styles.link} onClick={e => scrollTo(e, l.href)}>
                <span className={styles.num}>0{i+1}.</span>{l.label}
              </a>
            </li>
          ))}
        </ul>

        <a href="mailto:navenraam07@gmail.com" className={styles.cta}>
          Hire Me ✦
        </a>
      </div>
    </nav>
  )
}
