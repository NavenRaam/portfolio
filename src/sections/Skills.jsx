import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import styles from './Skills.module.css'

const categories = [
  {
    label: 'Languages',
    icon: '{ }',
    skills: [
      { name: 'Python', level: 90 },
      { name: 'JavaScript', level: 88 },
      { name: 'Java', level: 75 },
      { name: 'C / C++', level: 72 },
      { name: 'HTML / CSS', level: 92 },
    ],
  },
  {
    label: 'Frameworks',
    icon: '⬡',
    skills: [
      { name: 'React.js', level: 90 },
      { name: 'Next.js', level: 87 },
      { name: 'React Native', level: 80 },
      { name: 'Node.js / Express', level: 85 },
      { name: 'Tailwind CSS', level: 88 },
    ],
  },
  {
    label: 'Data & ML',
    icon: '◈',
    skills: [
      { name: 'NumPy / Pandas', level: 85 },
      { name: 'Scikit-learn', level: 82 },
      { name: 'TensorFlow', level: 70 },
      { name: 'PostgreSQL', level: 83 },
      { name: 'MongoDB', level: 80 },
    ],
  },
  {
    label: 'Tools & DevOps',
    icon: '⚙',
    skills: [
      { name: 'Git / GitHub', level: 90 },
      { name: 'Docker', level: 72 },
      { name: 'Figma', level: 75 },
      { name: 'Postman', level: 85 },
      { name: 'Supabase', level: 78 },
    ],
  },
]

const domains = [
  'Machine Learning', 'Cybersecurity', 'REST API Development',
  'Full Stack Dev', 'Data Science', 'React Native Mobile',
  'End-to-End AI Systems', 'Cryptography', 'Predictive Modeling',
]

export default function Skills() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(`.${styles.headline}`, {
        scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' },
        y: 60, opacity: 0, duration: 1.1, ease: 'expo.out',
      })
      gsap.from(`.${styles.catCard}`, {
        scrollTrigger: { trigger: `.${styles.grid}`, start: 'top 82%' },
        y: 50, opacity: 0, duration: 0.8, stagger: 0.1, ease: 'expo.out',
      })
      document.querySelectorAll(`.${styles.bar}`).forEach((bar) => {
        gsap.from(bar, {
          scrollTrigger: { trigger: bar, start: 'top 92%' },
          scaleX: 0, transformOrigin: 'left', duration: 1.2, ease: 'expo.out',
        })
      })
      gsap.from(`.${styles.domainTag}`, {
        scrollTrigger: { trigger: `.${styles.domains}`, start: 'top 85%' },
        scale: 0.8, opacity: 0, duration: 0.5, stagger: 0.05, ease: 'back.out(2)',
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="skills" ref={sectionRef} className={`${styles.skills} section`}>
      <div className="container">
        <div className={styles.header}>
          <span className={styles.sectionLabel}>// CHAPTER 02</span>
          <h2 className={styles.headline}>Skills &amp;<br /><em>Arsenal</em></h2>
          <div className={styles.sfxBg}>POW!</div>
        </div>

        <div className={styles.grid}>
          {categories.map((cat, i) => (
            <div key={i} className={styles.catCard}>
              <div className={styles.catHeader}>
                <span className={styles.catIcon}>{cat.icon}</span>
                <span className={styles.catLabel}>{cat.label}</span>
              </div>
              <div className={styles.skillList}>
                {cat.skills.map((sk, j) => (
                  <div key={j} className={styles.skill}>
                    <div className={styles.skillMeta}>
                      <span className={styles.skillName}>{sk.name}</span>
                      <span className={styles.skillPct}>{sk.level}%</span>
                    </div>
                    <div className={styles.track}>
                      <div className={styles.bar} style={{ width: `${sk.level}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Domain knowledge */}
        <div className={styles.domainsSection}>
          <div className={styles.domainsPanelBar}>DOMAIN KNOWLEDGE</div>
          <div className={styles.domains}>
            {domains.map((d, i) => (
              <span key={i} className={styles.domainTag}>{d}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
