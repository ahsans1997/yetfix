import styles from "@/app/page.module.css";

export default function About() {
  return (
    <section className={styles.about}>
      <div className={styles.aboutContainer}>
        <div className={styles.aboutContent}>
          <p className={styles.aboutEyebrow}>Why choose YetFix</p>
          <h2 className={styles.aboutTitle}>Software built for what&apos;s next.</h2>
          <p className={styles.aboutText}>
            YetFix is a software company that designs, builds, and maintains digital
            products that actually move the needle. We pair clean architecture with a
            practical, business‑first mindset so your product stays fast, stable, and
            easy to evolve.
          </p>
          <div className={styles.aboutGrid}>
            <div className={styles.aboutStat}>
              <span className={styles.aboutStatNumber}>1K+</span>
              <span className={styles.aboutStatLabel}>Tickets shipped</span>
            </div>
            <div className={styles.aboutStat}>
              <span className={styles.aboutStatNumber}>4.9</span>
              <span className={styles.aboutStatLabel}>Average rating</span>
            </div>
            <div className={styles.aboutStat}>
              <span className={styles.aboutStatNumber}>24h</span>
              <span className={styles.aboutStatLabel}>Typical response time</span>
            </div>
          </div>
        </div>
        <div className={styles.aboutCard}>
          <h3 className={styles.aboutCardTitle}>What we stand for</h3>
          <ul className={styles.aboutList}>
            <li>Clear roadmaps, estimates, and communication.</li>
            <li>Maintainable code that your team can own.</li>
            <li>Performance, security, and reliability by default.</li>
            <li>Long‑term partnerships over one‑off deliveries.</li>
          </ul>
        </div>
      </div>
    </section>
  );
}