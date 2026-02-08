import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.top}>
          <a href="/" className={styles.logo}>BookMyDoctor</a>
          <nav className={styles.links}>
            <a href="#features">Features</a>
            <a href="#how-it-works">How it works</a>
            <a href="/about">About</a>
            <a href="/contact">Contact</a>
            <a href="/privacy">Privacy</a>
            <a href="/terms">Terms</a>
          </nav>
        </div>
        <div className={styles.bottom}>
          <p>© {new Date().getFullYear()} BookMyDoctor. Doctor booking & healthcare management.</p>
        </div>
      </div>
    </footer>
  )
}
