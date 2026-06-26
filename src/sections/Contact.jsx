import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import styles from './Contact.module.css'

export default function Contact() {
  const sectionRef = useRef(null)
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(`.${styles.headline}`, {
        scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' },
        y: 60, opacity: 0, duration: 1.1, ease: 'expo.out',
      })
      gsap.from(`.${styles.leftPanel}`, {
        scrollTrigger: { trigger: `.${styles.grid}`, start: 'top 82%' },
        x: -50, opacity: 0, duration: 1, ease: 'expo.out',
      })
      gsap.from(`.${styles.formPanel}`, {
        scrollTrigger: { trigger: `.${styles.grid}`, start: 'top 82%' },
        x: 50, opacity: 0, duration: 1, ease: 'expo.out', delay: 0.1,
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  const onChange = e => setForm(p => ({ ...p, [e.target.name]: e.target.value }))

  const onSubmit = async e => {
    e.preventDefault()
    setSending(true)
    await new Promise(r => setTimeout(r, 1400))
    setSending(false)
    setSent(true)
  }

  return (
    <section id="contact" ref={sectionRef} className={`${styles.contact} section`}>
      <div className="container">
        <div className={styles.header}>
          <span className={styles.sectionLabel}>// FINAL CHAPTER</span>
          <h2 className={styles.headline}>Let's<br /><em>Connect!</em></h2>
          <div className={styles.sfxBg}>CALL!</div>
        </div>

        <div className={styles.grid}>
          {/* Left */}
          <div className={`${styles.leftPanel}`}>
            <div className={styles.panelHeader}>CONTACT INFO</div>
            <div className={styles.leftContent}>

              <div className={`bubble ${styles.introBubble}`}>
                Currently seeking internships &amp; entry-level full stack / ML roles. Let's build something!
              </div>

              <div className={styles.contactItems}>
                {[
                  { label: 'Email', val: 'navenraam07@gmail.com', href: 'mailto:navenraam07@gmail.com' },
                  { label: 'Phone', val: '6381392109', href: 'tel:6381392109' },
                  { label: 'GitHub', val: 'github.com/NavenRaam', href: 'https://github.com/NavenRaam' },
                  { label: 'LinkedIn', val: 'linkedin.com/in/naven-raam', href: 'https://linkedin.com/in/naven-raam' },
                  { label: 'Location', val: 'Chennai, Tamil Nadu, India', href: null },
                ].map((c, i) => (
                  <div key={i} className={styles.contactItem}>
                    <span className={styles.contactLabel}>{c.label}</span>
                    {c.href
                      ? <a href={c.href} target="_blank" rel="noopener noreferrer" className={styles.contactVal}>{c.val}</a>
                      : <span className={styles.contactVal}>{c.val}</span>
                    }
                  </div>
                ))}
              </div>

              <div className={styles.availability}>
                <div className={styles.availDot} />
                <span>Open to opportunities · Graduating 2027</span>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className={`${styles.formPanel}`}>
            <div className={styles.panelHeader}>SEND A MESSAGE</div>
            <div className={styles.formContent}>
              {sent ? (
                <div className={styles.success}>
                  <div className={styles.successIcon}>✓</div>
                  <h3 className={styles.successTitle}>MESSAGE SENT!</h3>
                  <p>Thanks for reaching out, I'll reply within 24 hours.</p>
                  <button className={styles.resetBtn} onClick={() => { setSent(false); setForm({ name: '', email: '', subject: '', message: '' }) }}>
                    Send Another
                  </button>
                </div>
              ) : (
                <form onSubmit={onSubmit} className={styles.form}>
                  <div className={styles.row}>
                    <div className={styles.field}>
                      <label className={styles.fieldLabel}>Name</label>
                      <input className={styles.input} type="text" name="name" required value={form.name} onChange={onChange} placeholder="Your name" />
                    </div>
                    <div className={styles.field}>
                      <label className={styles.fieldLabel}>Email</label>
                      <input className={styles.input} type="email" name="email" required value={form.email} onChange={onChange} placeholder="you@email.com" />
                    </div>
                  </div>
                  <div className={styles.field}>
                    <label className={styles.fieldLabel}>Subject</label>
                    <input className={styles.input} type="text" name="subject" value={form.subject} onChange={onChange} placeholder="Internship opportunity / collaboration / etc." />
                  </div>
                  <div className={styles.field}>
                    <label className={styles.fieldLabel}>Message</label>
                    <textarea className={`${styles.input} ${styles.textarea}`} name="message" required value={form.message} onChange={onChange} rows={5} placeholder="Tell me about what you're working on..." />
                  </div>
                  <button type="submit" className={styles.submitBtn} disabled={sending}>
                    {sending ? <><span className={styles.spinner} />Sending...</> : 'SEND IT ⟶'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
