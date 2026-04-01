import Link from "next/link";
import styles from "@/app/about/about.module.css";

const PROCESS = [
  {
    title: "Discovery",
    text: "We clarify goals, users, scope, and success metrics. Then we create a plan you can trust.",
  },
  {
    title: "Design",
    text: "UX flows, wireframes, and UI design (optional) so the product is clear before we build.",
  },
  {
    title: "Build",
    text: "We develop in small milestones with clean code, reviews, and regular demos to keep everything aligned.",
  },
  {
    title: "Launch & Improve",
    text: "We deploy, monitor, and iterate. Your product stays secure, fast, and easy to extend.",
  },
];

export default function About() {
  return (
    <div className={styles.page}>
      <header className={styles.hero}>
        <div className={styles.container}>
          <p className={styles.eyebrow}>About YetFix</p>
          <h1 className={styles.title}>A software company built for long‑term delivery.</h1>
          <p className={styles.subtitle}>
            We help teams design, build, and maintain software products — from web apps and
            mobile apps to UI/UX and staff augmentation.
          </p>
          <div className={styles.heroActions}>
            <Link href="/services" className={styles.primaryCta}>
              Explore services
            </Link>
            <Link href="/contact" className={styles.secondaryCta}>
              Let&apos;s talk
            </Link>
          </div>
        </div>
      </header>

      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.twoCol}>
            <div>
              <h2 className={styles.h2}>More about the company</h2>
              <p className={styles.p}>
                YetFix partners with startups and growing businesses to ship reliable software
                with a practical, business‑first mindset. We focus on clean architecture,
                performance, and predictable delivery so your product stays easy to evolve.
              </p>
              <div className={styles.stats}>
                <div className={styles.statCard}>
                  <span className={styles.statNumber}>4+</span>
                  <span className={styles.statLabel}>Core services</span>
                </div>
                <div className={styles.statCard}>
                  <span className={styles.statNumber}>Fast</span>
                  <span className={styles.statLabel}>Iteration cycles</span>
                </div>
                <div className={styles.statCard}>
                  <span className={styles.statNumber}>Clean</span>
                  <span className={styles.statLabel}>Maintainable code</span>
                </div>
              </div>
            </div>

            <div className={styles.valuesCard}>
              <h3 className={styles.h3}>How we work</h3>
              <ul className={styles.list}>
                <li>Clear communication and weekly updates.</li>
                <li>Quality-first engineering: reviews, testing, standards.</li>
                <li>Transparent scope and realistic timelines.</li>
                <li>Ownership mindset — we build like it&apos;s our product.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.sectionAlt}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <p className={styles.sectionEyebrow}>Our process</p>
            <h2 className={styles.h2}>A simple work process that keeps you in control.</h2>
          </div>

          <div className={styles.processGrid}>
            {PROCESS.map((step, idx) => (
              <div key={step.title} className={styles.processCard}>
                <div className={styles.processTop}>
                  <span className={styles.processIndex}>{String(idx + 1).padStart(2, "0")}</span>
                  <h3 className={styles.processTitle}>{step.title}</h3>
                </div>
                <p className={styles.processText}>{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.ctaSection}>
        <div className={styles.container}>
          <div className={styles.ctaCard}>
            <div>
              <h2 className={styles.ctaTitle}>Let&apos;s work together</h2>
              <p className={styles.ctaText}>
                Tell us what you&apos;re building. We&apos;ll respond with next steps, timelines,
                and the best engagement model for your team.
              </p>
            </div>
            <div className={styles.ctaActions}>
              <Link href="/contact" className={styles.primaryCta}>
                Contact us
              </Link>
              <Link href="/services" className={styles.secondaryCta}>
                View services
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

