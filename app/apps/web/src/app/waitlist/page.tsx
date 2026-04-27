'use client';
import { useState, useEffect, useRef } from 'react';

const LAUNCH_DATE = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000 + 17 * 60 * 60 * 1000);

const GIG_SERVICES = [
  'Plumbing','Electrical','HVAC','Landscaping','Painting','Carpentry',
  'Cleaning','Moving','Handyman','Roofing','Flooring','Web Development',
  'Graphic Design','Writing','Marketing','Photography','Auto Repair',
  'Personal Training','Tutoring','Pet Care','Delivery','Other'
];

function useCountdown(target: Date) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => { const i = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(i); }, []);
  const diff = Math.max(0, target.getTime() - now);
  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff % 86400000) / 3600000),
    minutes: Math.floor((diff % 3600000) / 60000),
    seconds: Math.floor((diff % 60000) / 1000),
  };
}

export default function WaitlistPage() {
  const cd = useCountdown(LAUNCH_DATE);
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState<'worker' | 'client' | ''>('');
  const [services, setServices] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [referralCode, setReferralCode] = useState('');
  const [showReferral, setShowReferral] = useState(false);
  const [showIdeas, setShowIdeas] = useState(false);
  const [idea, setIdea] = useState('');
  const [usernameStatus, setUsernameStatus] = useState<'idle'|'checking'|'available'|'taken'>('idle');
  const timerRef = useRef<any>(null);

  const toggleService = (s: string) => setServices(prev => prev.includes(s) ? prev.filter(x => x !== s) : [...prev, s]);

  const checkUsername = (val: string) => {
    setUsername(val);
    setUsernameStatus('idle');
    if (timerRef.current) clearTimeout(timerRef.current);
    if (val.length >= 3) {
      setUsernameStatus('checking');
      timerRef.current = setTimeout(() => {
        // Simulated check - in production call apiCheckUsername
        setUsernameStatus(val.toLowerCase() === 'admin' ? 'taken' : 'available');
      }, 800);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username || !email || !role) return;
    setSubmitted(true);
    setReferralCode(`VTL-${username.toUpperCase().slice(0,4)}-${Math.random().toString(36).slice(2,6).toUpperCase()}`);
  };

  const cdBox = (val: number, label: string) => (
    <div style={{ textAlign: 'center', minWidth: 80 }}>
      <div style={{ fontSize: 48, fontWeight: 900, fontFamily: 'var(--font-display)', color: 'var(--gold-2)', lineHeight: 1, textShadow: '0 0 30px rgba(201,168,76,0.3)' }}>{String(val).padStart(2,'0')}</div>
      <div style={{ fontSize: 10, color: 'var(--muted)', fontFamily: 'var(--font-mono)', letterSpacing: '0.2em', marginTop: 4, textTransform: 'uppercase' }}>{label}</div>
    </div>
  );

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(180deg, #010a20 0%, #020f2e 40%, #071435 100%)', color: 'var(--white)', padding: 0 }}>
      {/* FULL WIDTH HEADER */}
      <div style={{ background: 'linear-gradient(90deg, rgba(201,168,76,0.08), transparent, rgba(201,168,76,0.08))', borderBottom: '1px solid rgba(201,168,76,0.15)', padding: '16px 24px', textAlign: 'center' }}>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 22, color: 'var(--gold)', letterSpacing: '0.15em' }}>VERITAS NETWORK</div>
        <div style={{ fontSize: 11, color: 'var(--muted)', fontFamily: 'var(--font-mono)', letterSpacing: '0.2em', marginTop: 4 }}>TRUTH BECOMES TRUST</div>
      </div>

      <div style={{ maxWidth: 640, margin: '0 auto', padding: '40px 20px' }}>
        {/* COUNTDOWN */}
        <div style={{ textAlign: 'center', marginBottom: 40 }}>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 28, marginBottom: 8, color: 'var(--white)' }}>Launch Countdown</h1>
          <p style={{ color: 'var(--muted)', fontSize: 13, marginBottom: 24 }}>Claim your username before anyone else. First come, first served.</p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 16, flexWrap: 'wrap' }}>
            {cdBox(cd.days, 'Days')}{cdBox(cd.hours, 'Hours')}{cdBox(cd.minutes, 'Minutes')}{cdBox(cd.seconds, 'Seconds')}
          </div>
        </div>

        {!submitted ? (
          <form onSubmit={handleSubmit}>
            {/* USERNAME */}
            <div className="card-gold" style={{ marginBottom: 20, padding: '1.5rem' }}>
              <div className="card-title" style={{ fontSize: 16 }}>🏷️ Choose Your Username</div>
              <p style={{ fontSize: 12, color: 'var(--muted)', marginBottom: 12 }}>
                Your username is your permanent identity on Veritas. It appears on your TruScore profile, all badges, and every partner platform. Choose wisely — it cannot be changed.
              </p>
              <div style={{ position: 'relative' }}>
                <input className="v-input" value={username} onChange={e => checkUsername(e.target.value.replace(/[^a-zA-Z0-9_]/g,''))} placeholder="e.g. ProPlumber_Mike" style={{ paddingRight: 40 }} />
                {usernameStatus === 'checking' && <span style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', fontSize: 14 }}>⏳</span>}
                {usernameStatus === 'available' && <span style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--success)', fontSize: 14 }}>✅</span>}
                {usernameStatus === 'taken' && <span style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--danger)', fontSize: 14 }}>❌</span>}
              </div>
              {usernameStatus === 'available' && <p style={{ fontSize: 11, color: 'var(--success)', marginTop: 4 }}>Username available!</p>}
              {usernameStatus === 'taken' && <p style={{ fontSize: 11, color: 'var(--danger)', marginTop: 4 }}>Username taken. Try another.</p>}
            </div>

            {/* EMAIL */}
            <div style={{ marginBottom: 20 }}>
              <label className="v-label">Email Address</label>
              <input className="v-input" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" required />
            </div>

            {/* ROLE SELECTION */}
            <div style={{ marginBottom: 20 }}>
              <label className="v-label">I am a...</label>
              <div style={{ display: 'flex', gap: 12 }}>
                <button type="button" onClick={() => setRole('worker')}
                  style={{ flex: 1, padding: '16px', borderRadius: 12, border: '2px solid ' + (role === 'worker' ? 'var(--gold)' : 'var(--border-2)'), background: role === 'worker' ? 'rgba(201,168,76,0.08)' : 'transparent', cursor: 'pointer', textAlign: 'center' }}>
                  <div style={{ fontSize: 28, marginBottom: 4 }}>🔧</div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: role === 'worker' ? 'var(--gold)' : 'var(--white)' }}>Gig Worker</div>
                  <div style={{ fontSize: 11, color: 'var(--muted)', marginTop: 2 }}>I provide services</div>
                </button>
                <button type="button" onClick={() => setRole('client')}
                  style={{ flex: 1, padding: '16px', borderRadius: 12, border: '2px solid ' + (role === 'client' ? 'var(--cyan)' : 'var(--border-2)'), background: role === 'client' ? 'rgba(6,182,212,0.08)' : 'transparent', cursor: 'pointer', textAlign: 'center' }}>
                  <div style={{ fontSize: 28, marginBottom: 4 }}>💼</div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: role === 'client' ? 'var(--cyan)' : 'var(--white)' }}>Customer</div>
                  <div style={{ fontSize: 11, color: 'var(--muted)', marginTop: 2 }}>I hire for jobs</div>
                </button>
              </div>
            </div>

            {/* SERVICES */}
            {role && (
              <div style={{ marginBottom: 20 }}>
                <label className="v-label">{role === 'worker' ? 'Services You Offer' : 'Services You Need'}</label>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {GIG_SERVICES.map(s => (
                    <button key={s} type="button" onClick={() => toggleService(s)}
                      style={{ fontSize: 11, padding: '5px 12px', borderRadius: 999, border: '1px solid ' + (services.includes(s) ? 'var(--gold)' : 'var(--border-2)'), background: services.includes(s) ? 'rgba(201,168,76,0.1)' : 'transparent', color: services.includes(s) ? 'var(--gold)' : 'var(--muted)', cursor: 'pointer' }}>
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <button className="btn btn-gold" type="submit" style={{ width: '100%', padding: '16px 0', fontSize: 16, fontWeight: 800, marginTop: 8 }}>
              🛡️ Join the Waitlist →
            </button>
          </form>
        ) : (
          <div className="card-gold" style={{ textAlign: 'center', padding: '2rem' }}>
            <div style={{ fontSize: 48, marginBottom: 12 }}>🎉</div>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 22, color: 'var(--gold)', marginBottom: 8 }}>Welcome, @{username}!</h2>
            <p style={{ color: 'var(--muted)', fontSize: 13, marginBottom: 16 }}>You&apos;re on the Veritas waitlist. Your username is reserved.</p>
            <div className="serial-display" style={{ marginBottom: 8 }}>
              <div style={{ fontSize: 10, color: 'var(--muted)', marginBottom: 4 }}>YOUR REFERRAL CODE</div>
              <div className="serial-value" style={{ fontSize: 18 }}>{referralCode}</div>
            </div>
          </div>
        )}

        {/* 4 ACTION BUTTONS */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginTop: 24 }}>
          <a href="mailto:founder@veritasledger.com" className="card" style={{ textAlign: 'center', padding: '16px 12px', textDecoration: 'none', cursor: 'pointer', transition: 'border-color 0.2s' }}>
            <div style={{ fontSize: 24, marginBottom: 6 }}>✉️</div>
            <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--white)' }}>Email Us</div>
            <div style={{ fontSize: 10, color: 'var(--muted)' }}>Contact the founder</div>
          </a>
          <a href="/" className="card" style={{ textAlign: 'center', padding: '16px 12px', textDecoration: 'none', cursor: 'pointer' }}>
            <div style={{ fontSize: 24, marginBottom: 6 }}>🌐</div>
            <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--white)' }}>View Site</div>
            <div style={{ fontSize: 10, color: 'var(--muted)' }}>See the build in progress</div>
          </a>
          <button onClick={() => setShowIdeas(!showIdeas)} className="card" style={{ textAlign: 'center', padding: '16px 12px', cursor: 'pointer', border: '1px solid var(--border-2)', background: 'linear-gradient(135deg, #071435, #051a4a)' }}>
            <div style={{ fontSize: 24, marginBottom: 6 }}>💡</div>
            <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--white)' }}>Add Ideas</div>
            <div style={{ fontSize: 10, color: 'var(--muted)' }}>Suggest features</div>
          </button>
          <button onClick={() => setShowReferral(!showReferral)} className="card" style={{ textAlign: 'center', padding: '16px 12px', cursor: 'pointer', border: '1px solid var(--border-gold)', background: 'linear-gradient(135deg, #071435, #0a1933)' }}>
            <div style={{ fontSize: 24, marginBottom: 6 }}>🔗</div>
            <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--gold)' }}>Referral Rules</div>
            <div style={{ fontSize: 10, color: 'var(--muted)' }}>Earn rewards</div>
          </button>
        </div>

        {/* IDEAS PANEL */}
        {showIdeas && (
          <div className="card" style={{ marginTop: 16, padding: '1.25rem' }}>
            <div className="card-title">💡 Submit Your Ideas</div>
            <textarea value={idea} onChange={e => setIdea(e.target.value)} placeholder="What features would you like to see on Veritas?" style={{ width: '100%', minHeight: 80, background: 'var(--navy)', border: '1px solid var(--border-2)', borderRadius: 10, padding: '0.6rem 1rem', color: 'var(--white)', fontSize: 13, fontFamily: 'var(--font-body)', resize: 'vertical' }} />
            <button className="btn btn-cyan" style={{ marginTop: 8, width: '100%' }} onClick={() => { setIdea(''); setShowIdeas(false); }}>Submit Idea</button>
          </div>
        )}

        {/* REFERRAL PANEL */}
        {showReferral && (
          <div className="card-gold" style={{ marginTop: 16, padding: '1.25rem' }}>
            <div className="card-title">🔗 Referral Number &amp; Rules</div>
            {submitted && (
              <div className="serial-display" style={{ marginBottom: 12 }}>
                <span style={{ color: 'var(--muted)' }}>Your Code: </span>
                <span className="serial-value">{referralCode}</span>
              </div>
            )}
            <div style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.7 }}>
              <p><strong style={{ color: 'var(--gold)' }}>How it works:</strong></p>
              <p>1. Share your referral code with friends and colleagues.</p>
              <p>2. When they join the waitlist using your code, you both earn priority placement.</p>
              <p>3. Top referrers get Founding Member badges (serial-numbered, non-transferable).</p>
              <p>4. 5+ referrals = Gold Founding Badge. 20+ = Diamond Founding Badge.</p>
              <p>5. Founding Members get early access, reduced escrow fees for the first year, and a permanent profile badge.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
