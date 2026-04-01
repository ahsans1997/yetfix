import Link from "next/link";
import { SERVICES } from "../../components/services/data";
import styles from "./services.module.css";

export async function generateMetadata() {
  return {
    title: "YetFix | Services",
  };
}

export default function ServicesPage() {
  return (
    <>
      <p className={styles.pageLead}>
        Whether you&apos;re validating an idea or scaling an existing platform,
        YetFix can join at any stage — from discovery and design to development
        and long‑term support.
      </p>
      <div className={styles.serviceGrid}>
        {SERVICES.map((service) => (
          <Link
            key={service.slug}
            href={`/services/${service.slug}`}
            className={styles.serviceCard}
          >
            <h2 className={styles.serviceCardTitle}>{service.title}</h2>
            <p className={styles.serviceCardTag}>{service.tag}</p>
            <p className={styles.serviceCardDescription}>{service.description}</p>
            <Link href={`/services/${service.slug}`} className={styles.serviceCardCta}>Learn more →</Link>
          </Link>
        ))}
      </div>
    </>
  );
}
