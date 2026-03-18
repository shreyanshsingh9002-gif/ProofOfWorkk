import Link from "next/link";
import SiteFrame from "../components/SiteFrame";

const features = [
  {
    num: "01",
    icon: "🧬",
    label: "SHA-256 hashing in browser",
    tag: "Client-side",
  },
  {
    num: "02",
    icon: "⛓️",
    label: "Immutable timestamp proof on Sepolia",
    tag: "On-chain",
  },
  {
    num: "03",
    icon: "🔍",
    label: "Owner lookup and tamper detection",
    tag: "Verifiable",
  },
  {
    num: "04",
    icon: "⚡",
    label: "Fast manual hash verification",
    tag: "Instant",
  },
];

const stats = [
  { label: "Network", value: "Ethereum Sepolia", icon: "🌐" },
  { label: "Hash Standard", value: "SHA-256", icon: "🔏" },
  { label: "Contract Model", value: "On-chain Registry", icon: "📜" },
];

export default function HomePage() {
  return (
    <SiteFrame active="home">
      <main className="hero-grid glass">
        {/* Left: copy */}
        <section className="hero-copy">
          <p className="kicker">Decentralized File Verification</p>
          <h1>One-click proof&nbsp;for file&nbsp;authenticity</h1>
          <p className="subtitle">
            Generate a SHA-256 fingerprint, anchor it immutably on Ethereum
            Sepolia, and verify any document in seconds—no intermediaries.
          </p>

          <div className="cta-row">
            <Link href="/register" className="btn-primary">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                <polyline points="14 2 14 8 20 8"/>
                <line x1="12" y1="11" x2="12" y2="17"/>
                <line x1="9" y1="14" x2="15" y2="14"/>
              </svg>
              Register File
            </Link>
            <Link href="/verify" className="btn-secondary">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="9 11 12 14 22 4"/>
                <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>
              </svg>
              Verify Hash
            </Link>
          </div>
        </section>

        {/* Right: feature list */}
        <section className="hero-panel">
          <h3>Live Capabilities</h3>
          <ul className="feature-list">
            {features.map((f) => (
              <li key={f.num}>
                <span className="feature-num">{f.num}</span>
                <span style={{ flex: 1 }}>
                  <span style={{ marginRight: "0.4rem" }}>{f.icon}</span>
                  {f.label}
                </span>
                <span style={{
                  fontSize: "0.7rem",
                  padding: "0.18rem 0.55rem",
                  borderRadius: "999px",
                  background: "rgba(79,159,255,0.1)",
                  border: "1px solid rgba(79,159,255,0.22)",
                  color: "#85bfff",
                  fontWeight: 600,
                  whiteSpace: "nowrap",
                }}>
                  {f.tag}
                </span>
              </li>
            ))}
          </ul>
        </section>
      </main>

      {/* Stats */}
      <section className="stats-row">
        {stats.map((s) => (
          <article key={s.label} className="stat-card glass-soft">
            <span className="stat-icon">{s.icon}</span>
            <p className="stat-label">{s.label}</p>
            <p className="stat-value">{s.value}</p>
          </article>
        ))}
      </section>
    </SiteFrame>
  );
}
