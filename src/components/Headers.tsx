import Link from "next/link";

export default function Headers() {
  return (
    <header className="header">
      <nav className="header-inner">
        <div className="logo">
          <Link href="/">YetFix</Link>
        </div>
        <ul className="menu">
          <li className="menu-item">
            <Link href="/">Home</Link>
          </li>
          <li className="menu-item">
            <Link href="/about">About</Link>
          </li>
          <li className="menu-item">
            <Link href="/services">Services</Link>
          </li>
          <li className="menu-item">
            <Link href="/contact">Contact</Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}