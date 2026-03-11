
import Image from "next/image";
import styles from "@/app/page.module.css";
import Link from "next/link";

export default function Hero() {
  return (
    <section className={styles.hero}>
      <Image
        src="/images/hero/hero.jpg"
        alt="Team of software developers collaborating"
        fill
        priority
        sizes="100vw"
        className={styles.heroImage}
      />
      <div className={styles.heroOverlay}>
        <div className={styles.heroContainer}>
          <div className={styles.heroContent}>
            <p className={styles.heroEyebrow}>Smart software, real results</p>
            <h1 className={styles.heroTitle}>
              We build and maintain
              <span> software that scales.</span>
            </h1>
            <p className={styles.heroSubtitle}>
              YetFix is a software company focused on reliable, long‑term solutions —
              from modern web apps to internal tools that keep your business moving.
            </p>
            <div className={styles.heroActions}>
              <Link href="/services" className={styles.btnPrimary}>View Services</Link>
              <Link href="/contact" className={styles.btnGhost}>Contact Us</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}