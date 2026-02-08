import styles from './Features.module.css'

const features = [
  {
    icon: '📅',
    title: 'Book appointments',
    description: 'Find and book doctors by specialty. Choose a time that works for you and get instant confirmation.',
  },
  {
    icon: '📋',
    title: 'View prescriptions',
    description: 'Access your prescriptions in one place. Download, share, or refill—all securely stored.',
  },
  {
    icon: '👤',
    title: 'Manage your profile',
    description: 'Keep your medical info and preferences up to date. One profile across all your care.',
  },
  {
    icon: '💳',
    title: 'Secure payments',
    description: 'Pay for appointments and prescriptions with confidence. We use secure, encrypted payment options.',
  },
]

export default function Features() {
  return (
    <section id="features" className={styles.section}>
      <div className={styles.container}>
        <h2 className={styles.heading}>Everything you need for your healthcare</h2>
        <p className={styles.subheading}>
          BookMyDoctor brings doctor booking, healthcare management, and secure payments into one simple platform.
        </p>
        <div className={styles.grid}>
          {features.map((f) => (
            <div key={f.title} className={styles.card}>
              <div className={styles.icon}>{f.icon}</div>
              <h3 className={styles.title}>{f.title}</h3>
              <p className={styles.description}>{f.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
