import Link from "next/link";
import { SERVICES } from "@/components/services/data";
import styles from "@/app/page.module.css";

export default function Services() {
  return (
    <section className={styles.services}>
      <div className={styles.servicesContainer}>
        <div className={styles.servicesHeader}>
          <p className={styles.servicesEyebrow}>What we do</p>
          <h2 className={styles.servicesTitle}>Services tailored to your product.</h2>
          <p className={styles.servicesText}>
            Whether you&apos;re validating an idea or scaling an existing platform, YetFix can
            join at any stage — from discovery and design to development and long‑term support.
          </p>
        </div>
        <div className={styles.servicesGrid}>
          {SERVICES.map((service) => (
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
              className={styles.serviceCard}
            >
              <h3 className={styles.serviceTitle}>{service.title}</h3>
              <p className={styles.serviceTag}>{service.tag}</p>
              <p className={styles.serviceDescription}>{service.description}</p>
            </Link>
          ))}
        </div>
        <div className={styles.servicesCtaRow}>
          <Link href="/services" className={styles.servicesLink}>
            View all services
          </Link>
        </div>
      </div>
    </section>
  );
}