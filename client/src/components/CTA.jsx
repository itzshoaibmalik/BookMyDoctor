import styles from './CTA.module.css'

export default function CTA() {
  return (
    <section id="cta" className={styles.section}>
      <div className={styles.container}>
        <h2 className={styles.heading}>Ready to take control of your healthcare?</h2>
        <p className={styles.subheading}>
          Join BookMyDoctor today. Book your first doctor appointment in minutes.
        </p>
        <div className={styles.actions}>
          <a href="/signup" className={styles.btn}>Create free account</a>
        </div>
      </div>
    </section>
  )
}
