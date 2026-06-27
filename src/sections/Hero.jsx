import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { SplitText } from '../utils/SplitText'
import styles from './Hero.module.css'

export default function Hero() {
  const sectionRef = useRef(null)
  const headRef = useRef(null)
  const subRef = useRef(null)
  const badgeRef = useRef(null)
  const ctaRef = useRef(null)
  const sfxRef = useRef(null)
  const panelRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.2 })

      // Panel slide in
      tl.from(panelRef.current, { x: -60, opacity: 0, duration: 0.9, ease: 'expo.out' })

      // Badge pop
      tl.from(badgeRef.current, { scale: 0, opacity: 0, duration: 0.5, ease: 'back.out(2)' }, '-=0.5')

      // SFX bg text
      tl.from(sfxRef.current, { opacity: 0, scale: 1.2, duration: 0.8, ease: 'expo.out' }, '-=0.6')

      // Headline words
      if (headRef.current) {
        const split = new SplitText(headRef.current, { type: 'words' })
        if (split.words.length > 0) {
          tl.from(split.words, {
            y: '120%', opacity: 0, duration: 0.9, stagger: 0.06, ease: 'expo.out',
          }, '-=0.5')
        }
      }

      // Sub
      if (subRef.current) {
        tl.from(subRef.current, { y: 30, opacity: 0, duration: 0.8, ease: 'expo.out' }, '-=0.4')
      }

      // CTA
      if (ctaRef.current) {
        tl.from(ctaRef.current.children, {
          y: 20, opacity: 0, duration: 0.6, stagger: 0.1, ease: 'back.out(1.5)',
        }, '-=0.4')
      }
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="hero" ref={sectionRef} className={`${styles.hero} section`}>
      {/* Speed lines background */}
      <div className={`speed-lines ${styles.speedLines}`} />

      {/* Big manga SFX */}
      <div ref={sfxRef} className={`sfx ${styles.sfx}`}>LOADING!</div>

      <div className={`${styles.inner} container`}>
        <div ref={panelRef} className={styles.mainPanel}>
          {/* Top bar */}
          <div className={styles.panelBar}>
            <span className={styles.panelBarTag}>// MAIN CHARACTER</span>
            <span className={styles.panelBarDots}><i/><i/><i/></span>
          </div>

          <div className={styles.content}>
            <div className={styles.left}>
              {/* Speech bubble badge */}
              <div ref={badgeRef} className={`bubble ${styles.bubble}`}>
                ✦ Available for internships &amp; roles!
              </div>

              {/* Name headline */}
              <h1 ref={headRef} className={styles.headline}>
                Naven<br />Raam S
              </h1>

              {/* Role tag */}
              <div ref={subRef} className={styles.roleRow}>
                <span className={styles.roleTag}>Full Stack Dev</span>
                <span className={styles.roleSep}>×</span>
                <span className={styles.roleTag}>ML Engineer</span>
                <span className={styles.roleSep}>×</span>
                <span className={styles.roleTag}>CS Student</span>
              </div>

              <p className={styles.bio}>
                B.Tech CSE @ SRM IST Ramapuram · CGPA 9.42 · Class of 2027.<br/>
                Building AI-driven full stack systems and shipping things that matter.
              </p>

              <div ref={ctaRef} className={styles.cta}>
                <a href="#projects" className={styles.ctaPrimary}>View Projects ⟶</a>
                <a href="mailto:navenraam07@gmail.com" className={styles.ctaSecondary}>
                  navenraam07@gmail.com
                </a>
              </div>
            </div>

            <div className={styles.right}>
              {/* Stats panels */}
              <div className={styles.statsGrid}>
                {[
                  { n: '9.42', l: 'CGPA' },
                  { n: '3+', l: 'Projects' },
                  { n: '2027', l: 'Grad Year' },
                  { n: '4+', l: 'Certs' },
                ].map((s, i) => (
                  <div key={i} className={styles.statPanel}>
                    <span className={styles.statNum}>{s.n}</span>
                    <span className={styles.statLabel}>{s.l}</span>
                  </div>
                ))}
              </div>

              {/* Floating tech tags */}
              <div className={styles.techTags}>
                {['React.js', 'Next.js', 'Node.js', 'Python', 'Java', 'PostgreSQL', 'React Native', 'NumPy', 'Pandas'].map((t, i) => (
                  <span key={i} className={styles.techTag} style={{ animationDelay: `${i * 0.25}s` }}>{t}</span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Social strip */}
        <div className={styles.socialStrip}>
          {[
            { l: 'GitHub', u: 'https://github.com/NavenRaam' },
            { l: 'LinkedIn', u: 'https://www.linkedin.com/in/naven-raam-1565ba320/' },
            { l: '6381392109', u: 'tel:6381392109' },
          ].map((s, i) => (
            <a key={i} href={s.u} target="_blank" rel="noopener noreferrer" className={styles.socialItem}>
              {s.l} ↗
            </a>
          ))}
        </div>
      </div>

      {/* Scroll hint */}
      <div className={styles.scrollHint}>
        <span className={styles.scrollText}>SCROLL</span>
        <div className={styles.scrollLine}><div className={styles.scrollDot} /></div>
      </div>

      <div className={styles.bottomEdge} />
    </section>
  )
}
