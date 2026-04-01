import { notFound } from "next/navigation";
import { SERVICES, getServiceBySlug } from "../../../components/services/data";
import styles from "../services.module.css";
import Link from "next/link";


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
  return { title: `YetFix | ${service.title}` };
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
      <Link href="/services" className={styles.serviceDetailBack}>
        ← All services
      </Link>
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
        <Link href="/contact" className={styles.serviceDetailCtaLink}>
          Get in touch
        </Link>
      </div>
    </article>
  );
}
