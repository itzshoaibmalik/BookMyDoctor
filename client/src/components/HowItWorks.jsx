import styles from './HowItWorks.module.css'

const steps = [
  { num: '1', title: 'Sign up', text: 'Create your account in seconds. No lengthy forms.' },
  { num: '2', title: 'Find a doctor', text: 'Browse by specialty, location, or availability.' },
  { num: '3', title: 'Book & pay', text: 'Pick a slot and pay securely. Get instant confirmation.' },
  { num: '4', title: 'Manage care', text: 'View prescriptions and upcoming appointments anytime.' },
]

export default function HowItWorks() {
  return (
    <section id="how-it-works" className={styles.section}>
      <div className={styles.container}>
        <h2 className={styles.heading}>How it works</h2>
        <p className={styles.subheading}>
          From signup to your first doctor appointment—simple and fast.
        </p>
        <div className={styles.steps}>
          {steps.map((step) => (
            <div key={step.num} className={styles.step}>
              <div className={styles.num}>{step.num}</div>
              <h3 className={styles.title}>{step.title}</h3>
              <p className={styles.text}>{step.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
