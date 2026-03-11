import styles from "./services.module.css";

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className={styles.servicesLayout}>
      <header className={styles.servicesBanner}>
        <div className={styles.servicesBannerInner}>
          <h1 className={styles.servicesBannerTitle}>Services</h1>
          <p className={styles.servicesBannerSubtitle}>
            Custom software, mobile apps, UI/UX design, and staff augmentation — all from one team.
          </p>
        </div>
      </header>
      <main className={styles.servicesMain}>
        <div className={styles.servicesMainInner}>{children}</div>
      </main>
    </div>
  );
}
