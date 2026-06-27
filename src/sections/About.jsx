import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import styles from './About.module.css'

const timeline = [
  { year: '2021', title: 'Class X — DAV School', desc: 'CBSE · MPC · 77.1%' },
  { year: '2023', title: 'Class XII — DAV School', desc: 'CBSE · MPC · 82.8%' },
  { year: '2023', title: 'B.Tech CSE @ SRM IST Ramapuram', desc: 'Current CGPA: 9.42 / 10 · Expected 2027' },
  { year: '2024', title: 'Programming in Java', desc: 'NPTEL — IIT Kharagpur Certification' },
  { year: '2025', title: 'Full-Stack Web Dev Bootcamp', desc: 'Udemy · Mar 2025 · Completed end-to-end web development' },
  { year: '2025', title: 'Introduction to Machine Learning', desc: 'NPTEL — IIT Kharagpur Certification' },
  { year: '2026', title: 'Python for Data Science', desc: 'NPTEL — IIT Madras Certification' },
  { year: '2026', title: 'Arovy @ DevTrails Hackathon', desc: 'AI-driven income protection platform — Team hackathon build' },
]

export default function About() {
  const sectionRef   = useRef(null)
  const labelRef     = useRef(null)
  const headlineRef  = useRef(null)
  const bioPanelRef  = useRef(null)
  const infoPanelRef = useRef(null)
  const timelineRef  = useRef(null)

  useEffect(() => {
    // Wait a tick so DOM is ready
    const raf = requestAnimationFrame(() => {
      const ctx = gsap.context(() => {

        // Section label
        if (labelRef.current) {
          gsap.from(labelRef.current, {
            scrollTrigger: { trigger: labelRef.current, start: 'top 88%' },
            x: -40, opacity: 0, duration: 0.8, ease: 'expo.out',
          })
        }

        // Headline
        if (headlineRef.current) {
          gsap.from(headlineRef.current, {
            scrollTrigger: { trigger: headlineRef.current, start: 'top 88%' },
            y: 50, opacity: 0, duration: 1, ease: 'expo.out',
          })
        }

        // Bio panel slide in from left
        if (bioPanelRef.current) {
          gsap.from(bioPanelRef.current, {
            scrollTrigger: { trigger: bioPanelRef.current, start: 'top 88%' },
            x: -50, opacity: 0, duration: 1, ease: 'expo.out',
          })
        }

        // Info/timeline panel slide in from right
        if (infoPanelRef.current) {
          gsap.from(infoPanelRef.current, {
            scrollTrigger: { trigger: infoPanelRef.current, start: 'top 88%' },
            x: 50, opacity: 0, duration: 1, ease: 'expo.out', delay: 0.1,
          })
        }

        // Timeline items stagger
        if (timelineRef.current) {
          const items = timelineRef.current.querySelectorAll('[data-timeline-item]')
          if (items.length > 0) {
            gsap.from(items, {
              scrollTrigger: { trigger: timelineRef.current, start: 'top 88%' },
              x: -24, opacity: 0, duration: 0.65, stagger: 0.07, ease: 'expo.out',
            })
          }
        }

      }, sectionRef)

      return () => ctx.revert()
    })

    return () => cancelAnimationFrame(raf)
  }, [])

  return (
    <section id="about" ref={sectionRef} className={`${styles.about} section`}>
      <div className="container">

        {/* ── Header ── */}
        <div className={styles.header}>
          <span ref={labelRef} className={styles.sectionLabel}>// CHAPTER 01</span>
          <h2 ref={headlineRef} className={styles.headline}>
            About<br /><em>The Dev</em>
          </h2>
          <div className={styles.sfxBg} aria-hidden="true">ORIGIN!</div>
        </div>

        {/* ── Two-column grid ── */}
        <div className={styles.grid}>

          {/* ── Bio panel ── */}
          <div ref={bioPanelRef} className={styles.comicPanel}>
            <div className={styles.panelHeader}>PROFILE</div>
            <div className={styles.bioContent}>

              {/* Avatar */}
              <div className={styles.avatarWrap}>
                <div className={styles.avatarBox}>
                  <span className={styles.avatarInitials}>NR</span>
                </div>
                <div className={styles.avatarDecorBorder} />
              </div>

              {/* Bio text */}
              <div className={styles.bioText}>
                <p>
                  Computer Science undergraduate at <strong>SRM IST Ramapuram</strong> with a CGPA of 9.42,
                  graduating in 2027. Strong foundations in Full Stack Development, Machine Learning,
                  Data Science, and Software Engineering.
                </p>
                <p>
                  Proficient in Python, SQL, NumPy, Pandas, Scikit-learn — with hands-on experience
                  building AI-driven applications and data-driven solutions through academic projects
                  and hackathons.
                </p>
                <p>
                  Passionate about leveraging ML, statistical analysis, and automation to solve
                  real-world engineering challenges and generate actionable insights from data.
                </p>
              </div>

              {/* Info grid */}
              <div className={styles.infoGrid}>
                {[
                  { label: 'Email',    val: 'navenraam07@gmail.com', href: 'mailto:navenraam07@gmail.com' },
                  { label: 'Phone',    val: '6381392109',            href: 'tel:6381392109' },
                  { label: 'Languages',val: 'English · Tamil',       href: null },
                  { label: 'Location', val: 'Chennai, India',        href: null },
                ].map((item, i) => (
                  <div key={i} className={styles.infoItem}>
                    <span className={styles.infoLabel}>{item.label}</span>
                    {item.href
                      ? <a href={item.href} className={styles.infoVal}>{item.val}</a>
                      : <span className={styles.infoVal}>{item.val}</span>
                    }
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ── Timeline panel ── */}
          <div ref={infoPanelRef} className={styles.comicPanel}>
            <div className={styles.panelHeader}>STORY ARC — EDUCATION &amp; CERTS</div>
            <div ref={timelineRef} className={styles.timeline}>
              {timeline.map((item, i) => (
                <div key={i} data-timeline-item className={styles.timelineItem}>
                  <div className={styles.timelineYear}>{item.year}</div>
                  <div className={styles.timelineDot} />
                  <div className={styles.timelineContent}>
                    <h4 className={styles.timelineTitle}>{item.title}</h4>
                    <p className={styles.timelineDesc}>{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
