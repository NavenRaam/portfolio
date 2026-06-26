import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import styles from './Projects.module.css'

const projects = [
  {
    id: '01',
    title: 'Arovy',
    subtitle: 'AI-Driven Parametric Income Protection',
    period: 'Mar 2026 – May 2026',
    type: 'Hackathon · DevTrails',
    domain: 'Full Stack / AI & ML',
    featured: true,
    status: 'Hackathon Build',
    desc: 'Built an AI-driven parametric income protection platform for gig workers as part of a team hackathon. Delivers automatic claim-free payouts triggered by real-time weather and store disruption data.',
    highlights: [
      'Architected a 4-module system: React Native worker app, React.js admin dashboard, disruption monitoring panel, and Node.js/Express backend API',
      'Designed a multi-layer fraud defense engine using GPS zone validation, behavioral deviation detection, cluster anomaly monitoring, and a Trust Score multiplier',
    ],
    stack: ['React Native', 'React.js', 'Node.js', 'Express.js', 'Python', 'scikit-learn', 'PostgreSQL', 'Supabase'],
    github: 'https://github.com/NavenRaam/Hacktivate',
  },
  {
    id: '02',
    title: 'Cryptvault',
    subtitle: 'Secure Data Storage Platform',
    period: 'Oct 2025 – Nov 2025',
    type: 'College Project',
    domain: 'Cybersecurity / Full Stack',
    featured: true,
    status: 'Completed',
    desc: 'A secure data storage web application focused on applied cybersecurity and cryptography. Implemented AES encryption on the Python backend to encrypt and decrypt all stored data, ensuring end-to-end security.',
    highlights: [
      'Implemented AES (Advanced Encryption Standard) on the Python backend for end-to-end encryption of sensitive data',
      'Designed full-stack architecture with Next.js frontend cleanly separated from the Python cryptographic backend',
    ],
    stack: ['Next.js', 'JavaScript', 'Python', 'CSS'],
    github: 'https://github.com/NavenRaam/Cryptvault',
  },
  {
    id: '03',
    title: 'TrackFit',
    subtitle: 'Full Stack Fitness Tracking Web App',
    period: 'Nov 2024 – Jan 2025',
    type: 'Personal Project',
    domain: 'Full Stack Development',
    featured: false,
    status: 'Live',
    desc: 'A full-stack fitness tracking web application with workout logging, diet tracking, and user dashboard. Deployed on Vercel with GitHub-based continuous deployment.',
    highlights: [
      'Integrated Google OAuth via Google Cloud Console for secure user authentication',
      'Architected with planned ML integration for AI-personalized training plans adapting progressively to user data',
    ],
    stack: ['Next.js', 'MongoDB', 'Mongoose', 'Google OAuth', 'Tailwind CSS', 'JavaScript'],
    live: 'https://track-fit-nrdn.vercel.app/',
    github: 'https://github.com/NavenRaam/TrackFit',
  },
]

export default function Projects() {
  const sectionRef = useRef(null)
  const [active, setActive] = useState(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(`.${styles.headline}`, {
        scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' },
        y: 60, opacity: 0, duration: 1.1, ease: 'expo.out',
      })
      gsap.from(`.${styles.projectCard}`, {
        scrollTrigger: { trigger: `.${styles.projectList}`, start: 'top 82%' },
        y: 50, opacity: 0, duration: 0.9, stagger: 0.12, ease: 'expo.out',
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="projects" ref={sectionRef} className={`${styles.projects} section`}>
      <div className="container">
        <div className={styles.header}>
          <span className={styles.sectionLabel}>// CHAPTER 03</span>
          <h2 className={styles.headline}>Projects<br /><em>&amp; Builds</em></h2>
          <div className={styles.sfxBg}>SHIP IT!</div>
        </div>

        <div className={styles.projectList}>
          {projects.map((p, i) => (
            <div
              key={i}
              className={`${styles.projectCard} ${p.featured ? styles.featured : ''}`}
              onMouseEnter={() => setActive(p.id)}
              onMouseLeave={() => setActive(null)}
            >
              {/* Card header bar */}
              <div className={styles.cardBar}>
                <span className={styles.cardId}>{p.id}</span>
                <span className={styles.cardDomain}>{p.domain}</span>
                <span className={styles.cardStatus}>{p.status}</span>
                <span className={styles.cardPeriod}>{p.period}</span>
              </div>

              <div className={styles.cardBody}>
                <div className={styles.cardLeft}>
                  <span className={styles.cardType}>{p.type}</span>
                  <h3 className={styles.cardTitle}>{p.title}</h3>
                  <h4 className={styles.cardSub}>{p.subtitle}</h4>
                  <p className={styles.cardDesc}>{p.desc}</p>

                  <ul className={styles.highlights}>
                    {p.highlights.map((h, j) => (
                      <li key={j} className={styles.highlight}>
                        <span className={styles.highlightBullet}>▸</span>
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className={styles.cardRight}>
                  {/* Mock code panel */}
                  <div className={styles.codePanel}>
                    <div className={styles.codePanelBar}>
                      <i/><i/><i/>
                      <span>{p.title.toLowerCase()}/</span>
                    </div>
                    <pre className={styles.codeSnippet}>{`const project = {
  name: "${p.title}",
  status: "${p.status}",
  stack: [
${p.stack.slice(0, 3).map(s => `    "${s}",`).join('\n')}
    ...
  ]
}`}</pre>
                  </div>

                  {/* Stack tags */}
                  <div className={styles.stack}>
                    {p.stack.map(s => (
                      <span key={s} className={styles.stackTag}>{s}</span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className={styles.links}>
                    {p.github && (
                      <a href={p.github} target="_blank" rel="noopener noreferrer" className={styles.linkBtn}>
                        GitHub ↗
                      </a>
                    )}
                    {p.live && (
                      <a href={p.live} target="_blank" rel="noopener noreferrer" className={styles.linkBtnInv}>
                        Live Demo ↗
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className={styles.moreCta}>
          <span className={styles.moreText}>More on GitHub</span>
          <a href="https://github.com/NavenRaam" target="_blank" rel="noopener noreferrer" className={styles.moreBtn}>
            github.com/NavenRaam ↗
          </a>
        </div>
      </div>
    </section>
  )
}
