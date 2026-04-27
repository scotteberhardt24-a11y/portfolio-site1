'use client';

const VERITAS_PRODUCTS = [
  {
    name: 'VERITAS TRUST LEDGER',
    tagline: 'Portable Reputation for the Gig Economy',
    description: 'TruScore, Escrow, and Badges — the trust layer every platform runs on.',
    status: 'LIVE',
    icon: '🛡️',
    color: 'var(--gold)',
    href: '/dashboard',
  },
  {
    name: 'VERITAS RENT-A-BOT',
    tagline: 'AI-Powered Workforce Automation',
    description: 'Deploy AI agents to handle scheduling, invoicing, and client communication for gig workers.',
    status: 'COMING SOON',
    icon: '🤖',
    color: 'var(--cyan)',
    href: '#',
  },
  {
    name: 'VERITAS VAULT',
    tagline: 'Secure Document Storage',
    description: 'Encrypted, tamper-proof storage for contracts, licenses, certifications, and proof of work.',
    status: 'COMING SOON',
    icon: '🔐',
    color: '#a78bfa',
    href: '#',
  },
  {
    name: 'VERITAS TOKEN',
    tagline: 'The Currency of Trust',
    description: 'Earn and spend Veritas Coin across the ecosystem. Reduced fees, staking rewards, and governance.',
    status: 'COMING SOON',
    icon: '🪙',
    color: '#f59e0b',
    href: '#',
  },
];

export default function NetworkPage() {
  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(180deg, #010a20 0%, #020f2e 40%, #071435 100%)', color: 'var(--white)' }}>
      {/* FULL WIDTH HEADER */}
      <div style={{ background: 'linear-gradient(90deg, rgba(201,168,76,0.08), transparent, rgba(201,168,76,0.08))', borderBottom: '1px solid rgba(201,168,76,0.15)', padding: '16px 24px', textAlign: 'center' }}>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 22, color: 'var(--gold)', letterSpacing: '0.15em' }}>VERITAS NETWORK</div>
        <div style={{ fontSize: 11, color: 'var(--muted)', fontFamily: 'var(--font-mono)', letterSpacing: '0.2em', marginTop: 4 }}>TRUTH BECOMES TRUST</div>
      </div>

      <div style={{ maxWidth: 800, margin: '0 auto', padding: '48px 20px' }}>
        <div style={{ textAlign: 'center', marginBottom: 48 }}>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 32, marginBottom: 8 }}>The Veritas Ecosystem</h1>
          <p style={{ color: 'var(--muted)', fontSize: 14, maxWidth: 500, margin: '0 auto' }}>
            One network. Multiple products. All built on the same trust infrastructure — portable, verified, permanent.
          </p>
        </div>

        <div style={{ display: 'grid', gap: 20 }}>
          {VERITAS_PRODUCTS.map((p) => (
            <a key={p.name} href={p.href} style={{
              display: 'block', textDecoration: 'none',
              background: 'linear-gradient(135deg, #071435, #051a4a)',
              border: `1px solid ${p.status === 'LIVE' ? 'rgba(201,168,76,0.3)' : 'var(--border-2)'}`,
              borderRadius: 16, padding: '1.5rem', transition: 'border-color 0.2s, transform 0.2s',
            }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 16 }}>
                <div style={{ fontSize: 36, flexShrink: 0 }}>{p.icon}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
                    <span style={{ fontFamily: 'var(--font-display)', fontSize: 16, color: p.color, letterSpacing: '0.05em' }}>{p.name}</span>
                    <span style={{
                      fontSize: 9, fontFamily: 'var(--font-mono)', padding: '2px 8px', borderRadius: 999, letterSpacing: '0.05em',
                      background: p.status === 'LIVE' ? 'rgba(34,197,94,0.12)' : 'rgba(255,255,255,0.05)',
                      border: `1px solid ${p.status === 'LIVE' ? 'rgba(34,197,94,0.3)' : 'rgba(255,255,255,0.08)'}`,
                      color: p.status === 'LIVE' ? '#22c55e' : 'var(--muted)',
                    }}>{p.status}</span>
                  </div>
                  <div style={{ fontSize: 13, color: 'var(--gold)', fontStyle: 'italic', marginBottom: 6 }}>{p.tagline}</div>
                  <div style={{ fontSize: 12, color: 'var(--muted)', lineHeight: 1.6 }}>{p.description}</div>
                </div>
              </div>
            </a>
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: 48 }}>
          <a href="/waitlist" className="btn btn-gold" style={{ fontSize: 15, padding: '14px 40px' }}>Join the Waitlist →</a>
        </div>
      </div>
    </div>
  );
}
