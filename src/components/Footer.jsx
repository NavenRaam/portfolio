import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`${styles.inner} container`}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <div className={styles.logo}>
              <span className={styles.logoInv}>NR</span>
              <span className={styles.logoSub}>S</span>
            </div>
            <p className={styles.tagline}>
              NAVEN RAAM S<br />
              <span>B.Tech CSE · SRM IST Ramapuram · 2027</span>
            </p>
          </div>

          <nav className={styles.nav}>
            <div className={styles.navCol}>
              <span className={styles.navLabel}>Navigate</span>
              {['About', 'Skills', 'Projects', 'Contact'].map(l => (
                <a key={l} href={`#${l.toLowerCase()}`} className={styles.navLink}>{l}</a>
              ))}
            </div>
            <div className={styles.navCol}>
              <span className={styles.navLabel}>Connect</span>
              <a href="https://github.com/NavenRaam" target="_blank" rel="noopener noreferrer" className={styles.navLink}>GitHub</a>
              <a href="https://linkedin.com/in/naven-raam" target="_blank" rel="noopener noreferrer" className={styles.navLink}>LinkedIn</a>
              <a href="mailto:navenraam07@gmail.com" className={styles.navLink}>Email</a>
              <a href="tel:6381392109" className={styles.navLink}>Phone</a>
            </div>
          </nav>
        </div>

        <div className={styles.bottom}>
          <span className={styles.copy}>© 2027 Naven Raam S · Built with React, Three.js & GSAP</span>
          <span className={styles.copy}>Made in Chennai ♥</span>
        </div>
      </div>
    </footer>
  )
}
