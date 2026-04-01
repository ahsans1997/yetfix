import Link from "next/link";
import { SERVICES } from "@/components/services/data";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <Link href="/" className="footer-logo">
            YetFix
          </Link>
          <p className="footer-text">
            A software company building web apps, mobile apps, UI/UX, and flexible teams.
          </p>
        </div>

        <div className="footer-cols">
          <div className="footer-col">
            <p className="footer-col-title">Company</p>
            <ul className="footer-links">
              <li>
                <Link href="/about">About</Link>
              </li>
              <li>
                <Link href="/services">Services</Link>
              </li>
              <li>
                <Link href="/contact">Contact</Link>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <p className="footer-col-title">Services</p>
            <ul className="footer-links">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link href={`/services/${service.slug}`}>{service.title}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-bottom-inner">
          <p>© {new Date().getFullYear()} YetFix. All rights reserved.</p>
          <p className="footer-made">
            Built with <span aria-hidden="true">•</span> Next.js
          </p>
        </div>
      </div>
    </footer>
  );
}
