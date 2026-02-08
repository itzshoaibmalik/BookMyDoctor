import styles from './Hero.module.css'

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.container}>
        <div className={styles.content}>
          <h1 className={styles.title}>
            Doctor booking & healthcare management, simplified
          </h1>
          <p className={styles.subtitle}>
            Book doctor appointments, manage your healthcare, and take control of your health—all in one place.
          </p>
          <div className={styles.actions}>
            <a href="#cta" className={styles.primaryBtn}>Get started</a>
            <a href="#features" className={styles.secondaryBtn}>Learn more</a>
          </div>
        </div>
        <div className={styles.visual}>
          <div className={styles.cardStack}>
            <div className={styles.card}></div>
            <div className={styles.card}></div>
            <div className={styles.card}></div>
          </div>
        </div>
      </div>
    </section>
  )
}
