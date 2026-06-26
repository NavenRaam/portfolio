import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import styles from './About.module.css'

gsap.registerPlugin(ScrollTrigger)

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
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(`.${styles.sectionLabel}`, {
        scrollTrigger: { trigger: sectionRef.current, start: 'top 82%' },
        x: 10, opacity: 1, duration: 0.8, ease: 'expo.out',
      })
      gsap.from(`.${styles.headline}`, {
        scrollTrigger: { trigger: sectionRef.current, start: 'top 78%' },
        y: 60, opacity: 1, duration: 1.1, ease: 'expo.out',
      })
      gsap.from(`.${styles.bioPanel}`, {
        scrollTrigger: { trigger: sectionRef.current, start: 'top 82%' },
        x: -50, opacity: 1, duration: 1, ease: 'expo.out',
      })
      gsap.from(`.${styles.infoPanel}`, {
        scrollTrigger: { trigger: sectionRef.current, start: 'top 82%' },
        x: 50, opacity: 1, duration: 1, ease: 'expo.out', delay: 0.1,
      })
      gsap.from(`.${styles.timelineItem}`, {
        scrollTrigger: { trigger: sectionRef.current, start: 'top 82%' },
        x: -30, opacity: 1, duration: 0.7, stagger: 0.08, ease: 'expo.out',
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="about" ref={sectionRef} className={`${styles.about} section`}>
      <div className="container">
        {/* Header */}
        <div className={styles.header}>
          <span className={styles.sectionLabel}>// CHAPTER 01</span>
          <h2 className={styles.headline}>About<br /><em>The Dev</em></h2>
          <div className={styles.sfxBg}>ORIGIN!</div>
        </div>

        <div className={styles.grid}>
          {/* Bio panel */}
          <div className={`${styles.bioPanel} ${styles.comicPanel}`}>
            <div className={styles.panelHeader}>
              <span>PROFILE</span>
            </div>
            <div className={styles.bioContent}>
              {/* Avatar placeholder */}
              <div className={styles.avatar}>
                <div className={styles.avatarInner}>
                  <span className={styles.avatarInitials}>NR</span>
                  <div className={styles.avatarDecor} />
                </div>
              </div>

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

              <div className={styles.infoGrid}>
                <div className={styles.infoItem}>
                  <span className={styles.infoLabel}>Email</span>
                  <a href="mailto:navenraam07@gmail.com" className={styles.infoVal}>navenraam07@gmail.com</a>
                </div>
                <div className={styles.infoItem}>
                  <span className={styles.infoLabel}>Phone</span>
                  <span className={styles.infoVal}>6381392109</span>
                </div>
                <div className={styles.infoItem}>
                  <span className={styles.infoLabel}>Languages</span>
                  <span className={styles.infoVal}>English · Tamil</span>
                </div>
                <div className={styles.infoItem}>
                  <span className={styles.infoLabel}>Location</span>
                  <span className={styles.infoVal}>Chennai, India</span>
                </div>
              </div>
            </div>
          </div>

          {/* Timeline / Journey panel */}
          <div className={`${styles.infoPanel} ${styles.comicPanel}`}>
            <div className={styles.panelHeader}><span>STORY ARC — EDUCATION &amp; CERTS</span></div>
            <div ref={null} className={styles.timeline}>
              {timeline.map((item, i) => (
                <div key={i} className={styles.timelineItem}>
                  <div className={styles.timelineYear}>
                    <span>{item.year}</span>
                  </div>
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
