import { notFound } from "next/navigation";
import { SERVICES, getServiceBySlug } from "../data";
import styles from "../services.module.css";


export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return { title: "Service not found" };
  return { title: `${service.title} | YetFix Services` };
}

export default async function ServiceShowPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  return (
    <article className={styles.serviceDetail}>
      <a href="/services" className={styles.serviceDetailBack}>
        ← All services
      </a>
      <p className={styles.serviceDetailTag}>{service.tag}</p>
      <h1 className={styles.serviceDetailTitle}>{service.title}</h1>
      <p className={styles.serviceDetailIntro}>{service.longDescription}</p>
      <h2 className={styles.serviceDetailSectionTitle}>What we offer</h2>
      <ul className={styles.serviceDetailList}>
        {service.highlights.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <div className={styles.serviceDetailCta}>
        <a href="/contact" className={styles.serviceDetailCtaLink}>
          Get in touch
        </a>
      </div>
    </article>
  );
}
