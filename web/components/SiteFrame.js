import Link from "next/link";

const links = [
  {
    href: "/",
    label: "Home",
    key: "home",
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
        <polyline points="9 22 9 12 15 12 15 22"/>
      </svg>
    ),
  },
  {
    href: "/register",
    label: "Register",
    key: "register",
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
        <polyline points="14 2 14 8 20 8"/>
        <line x1="12" y1="11" x2="12" y2="17"/>
        <line x1="9" y1="14" x2="15" y2="14"/>
      </svg>
    ),
  },
  {
    href: "/verify",
    label: "Verify",
    key: "verify",
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="9 11 12 14 22 4"/>
        <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>
      </svg>
    ),
  },
];

export default function SiteFrame({ active = "home", children }) {
  return (
    <div className="app-bg">
      <div className="ambient ambient-a" />
      <div className="ambient ambient-b" />
      <div className="ambient ambient-c" />

      <div className="shell">
        <header className="topbar glass">
          <Link href="/" className="brand" aria-label="FileProof Home">
            <span className="brand-icon">🔐</span>
            <span>FileProof</span>
          </Link>

          <nav className="nav-pill" aria-label="Primary">
            {links.map((item) => (
              <Link
                key={item.key}
                href={item.href}
                className={`nav-link ${active === item.key ? "active" : ""}`}
              >
                {item.icon}
                {item.label}
              </Link>
            ))}
          </nav>

          <span className="chain-pill">
            <span className="chain-dot" />
            Sepolia
          </span>
        </header>

        {children}
      </div>
    </div>
  );
}
