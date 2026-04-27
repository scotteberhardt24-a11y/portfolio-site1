'use client';
import { useEffect, useState } from 'react';
import { useAuth } from '../layout';

function Metric({ label, value, sub, icon, color, trend }) {
  return (
    <div style={{ background: 'linear-gradient(135deg, rgba(7,20,53,0.95), rgba(5,26,74,0.8))', border: '1px solid rgba(6,182,212,0.12)', borderRadius: 14, padding: '16px 18px', flex: 1, minWidth: 170, position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', top: -15, right: -15, width: 50, height: 50, borderRadius: '50%', background: color || 'rgba(6,182,212,0.1)', opacity: 0.2, filter: 'blur(15px)' }} />
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
        <span style={{ fontSize: 16 }}>{icon}</span>
        <span style={{ fontSize: 9, fontFamily: 'var(--font-mono)', color: 'var(--muted)', letterSpacing: '0.12em', textTransform: 'uppercase' }}>{label}</span>
      </div>
      <div style={{ fontSize: 28, fontWeight: 900, fontFamily: 'var(--font-mono)', color: 'var(--white)', lineHeight: 1 }}>{value}</div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 6 }}>
        {trend !== undefined && <span style={{ fontSize: 10, color: trend >= 0 ? '#22c55e' : '#ef4444', fontFamily: 'var(--font-mono)' }}>{trend >= 0 ? '↑' : '↓'} {Math.abs(trend)}%</span>}
        {sub && <span style={{ fontSize: 10, color: 'var(--muted)' }}>{sub}</span>}
      </div>
    </div>
  );
}

function BarChart({ data, labels, color }) {
  const max = Math.max(...data, 1), h = 120, w = 400, barW = w / data.length * 0.6, gap = w / data.length * 0.4;
  return (
    <svg viewBox={`0 0 ${w} ${h + 20}`} style={{ display: 'block', width: '100%', maxWidth: w }}>
      {data.map((v, i) => {
        const bh = (v / max) * h; const x = i * (barW + gap) + gap / 2;
        return (<g key={i}><rect x={x} y={h - bh} width={barW} height={bh} rx={4} fill={color || '#06b6d4'} fillOpacity="0.7" /><text x={x + barW / 2} y={h + 14} textAnchor="middle" fill="rgba(255,255,255,0.3)" fontSize="8" fontFamily="monospace">{labels?.[i] || ''}</text></g>);
      })}
    </svg>
  );
}

function TierBar({ tiers }) {
  const total = tiers.reduce((s, t) => s + t.count, 0) || 1;
  return (
    <div>
      <div style={{ display: 'flex', height: 12, borderRadius: 6, overflow: 'hidden', marginBottom: 10 }}>
        {tiers.map((t, i) => (<div key={i} style={{ width: (t.count / total * 100) + '%', background: t.color }} title={`${t.name}: ${t.count}`} />))}
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
        {tiers.map((t, i) => (<div key={i} style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 10, color: 'var(--muted)' }}><div style={{ width: 8, height: 8, borderRadius: 2, background: t.color }} />{t.name}: <strong style={{ color: 'var(--white)' }}>{t.count.toLocaleString()}</strong></div>))}
      </div>
    </div>
  );
}

function Activity({ text, time, type }) {
  const icons = { user: '👤', escrow: '🔒', job: '💼', badge: '🏆', dispute: '⚖️', system: '⚙️' };
  return (
    <div style={{ display: 'flex', gap: 10, padding: '8px 0', borderBottom: '1px solid var(--border)', alignItems: 'flex-start' }}>
      <span style={{ fontSize: 14, marginTop: 2 }}>{icons[type] || '📌'}</span>
      <div style={{ flex: 1 }}><div style={{ fontSize: 12, color: 'var(--white)', lineHeight: 1.5 }}>{text}</div><div style={{ fontSize: 9, color: 'var(--muted)', fontFamily: 'var(--font-mono)', marginTop: 2 }}>{time}</div></div>
    </div>
  );
}

export default function AdminPage() {
  const { user } = useAuth();
  const [clock, setClock] = useState('');
  useEffect(() => { const t = setInterval(() => setClock(new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' })), 1000); return () => clearInterval(t); }, []);

  const s = { totalUsers: 43207, newToday: 187, workers: 28340, clients: 14867, escrowVol: 5280300, escrowActive: 1531, escrowReleased: 42180, escrowDisputed: 89, feeRev: 132007, totalJobs: 58420, openJobs: 3210, completedJobs: 52180, avgScore: 412, avgRating: 4.7, badges: 127500, activeDisputes: 12, resolved: 77, fraudFlags: 3, suspicious: 8, detectAcc: 99.9, ledgerInt: 100, uptime: 99.97, avgMs: 42, dbConn: 18, waitlist: 12840 };
  const tiers = [{ name: 'Starter', count: 18200, color: '#94a3b8' }, { name: 'Bronze', count: 12400, color: '#cd7f32' }, { name: 'Silver', count: 7100, color: '#c0c0c0' }, { name: 'Gold', count: 3800, color: '#ffd700' }, { name: 'Platinum', count: 1407, color: '#e5e4e2' }, { name: 'Diamond', count: 300, color: '#b9f2ff' }];
  const ml = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  const mu = [2100, 3800, 5200, 7400, 10200, 14800, 19200, 24600, 30100, 35400, 39800, 43207];

  if (user?.role !== 'admin') return (<div style={{ maxWidth: 600, textAlign: 'center', padding: '80px 20px' }}><div style={{ fontSize: 48, marginBottom: 16 }}>🔒</div><h2 style={{ fontFamily: 'var(--font-display)', fontSize: 22, marginBottom: 8 }}>Admin Access Required</h2><p style={{ color: 'var(--muted)', fontSize: 13 }}>Contact the system administrator for access.</p></div>);

  const panel = (children, extra) => ({ background: 'linear-gradient(135deg, rgba(7,20,53,0.95), rgba(5,26,74,0.8))', border: '1px solid rgba(6,182,212,0.12)', borderRadius: 16, padding: '20px', ...extra });

  return (
    <div style={{ maxWidth: 1300 }} className="animate-fade-up">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 28, flexWrap: 'wrap', gap: 16 }}>
        <div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 26, marginBottom: 4 }}>Welcome Back, <span style={{ color: 'var(--gold-2)' }}>{user?.name || 'Admin'}</span></h2>
          <p style={{ color: 'var(--muted)', fontSize: 12, fontFamily: 'var(--font-mono)' }}>Administrator · {clock}</p>
        </div>
        <div className="live-pill"><div className="live-dot" /> SYSTEM ONLINE</div>
      </div>

      <div style={{ display: 'flex', gap: 14, marginBottom: 20, flexWrap: 'wrap' }}>
        <Metric icon="👥" label="Total Users" value={s.totalUsers.toLocaleString()} trend={4.3} sub="this month" color="rgba(6,182,212,0.3)" />
        <Metric icon="💰" label="Escrow Volume" value={'$' + (s.escrowVol / 1e6).toFixed(1) + 'M'} trend={12.8} sub="all time" color="rgba(201,168,76,0.3)" />
        <Metric icon="⚖️" label="Active Disputes" value={String(s.activeDisputes)} sub={s.resolved + ' resolved'} color="rgba(239,68,68,0.2)" />
        <Metric icon="✅" label="Escrow Reliability" value="99.5%" trend={0.2} sub="release rate" color="rgba(34,197,94,0.3)" />
      </div>

      <div style={{ display: 'flex', gap: 14, marginBottom: 24, flexWrap: 'wrap' }}>
        <Metric icon="🔧" label="Workers" value={s.workers.toLocaleString()} sub={'+' + s.newToday + ' today'} color="rgba(6,182,212,0.2)" />
        <Metric icon="💼" label="Clients" value={s.clients.toLocaleString()} color="rgba(201,168,76,0.2)" />
        <Metric icon="📋" label="Total Jobs" value={s.totalJobs.toLocaleString()} sub={s.openJobs + ' open'} color="rgba(6,182,212,0.2)" />
        <Metric icon="🏆" label="Badges" value={s.badges.toLocaleString()} color="rgba(255,215,0,0.2)" />
        <Metric icon="📝" label="Waitlist" value={s.waitlist.toLocaleString()} trend={8.1} color="rgba(185,242,255,0.2)" />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(380px, 1fr))', gap: 20, marginBottom: 24 }}>
        <div style={panel()}><div className="card-title" style={{ marginBottom: 16 }}>📈 User Growth</div><BarChart data={mu} labels={ml} color="#06b6d4" /></div>
        <div style={{ ...panel(), borderColor: 'rgba(201,168,76,0.12)' }}>
          <div className="card-title" style={{ marginBottom: 16 }}>🎖 Tier Distribution</div>
          <TierBar tiers={tiers} />
          <div style={{ marginTop: 16, display: 'flex', gap: 16, flexWrap: 'wrap' }}>
            <div style={{ fontSize: 11, color: 'var(--muted)' }}>Avg TruScore: <strong style={{ color: 'var(--cyan)' }}>{s.avgScore}</strong></div>
            <div style={{ fontSize: 11, color: 'var(--muted)' }}>Avg Rating: <strong style={{ color: 'var(--gold)' }}>{s.avgRating}</strong></div>
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: 20, marginBottom: 24 }}>
        <div style={panel()}>
          <div className="card-title" style={{ marginBottom: 16 }}>🔒 Security Audit</div>
          <div style={{ fontSize: 42, fontWeight: 900, fontFamily: 'var(--font-mono)', color: '#22c55e', marginBottom: 4 }}>{s.detectAcc}%</div>
          <div style={{ fontSize: 11, color: 'var(--muted)', marginBottom: 16 }}>Detection Accuracy</div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <div style={{ background: 'rgba(239,68,68,0.05)', border: '1px solid rgba(239,68,68,0.15)', borderRadius: 10, padding: 12 }}><div style={{ fontSize: 9, fontFamily: 'var(--font-mono)', color: 'var(--muted)', marginBottom: 4 }}>FRAUD FLAGS</div><div style={{ fontSize: 22, fontWeight: 800, fontFamily: 'var(--font-mono)', color: '#ef4444' }}>{s.fraudFlags}</div></div>
            <div style={{ background: 'rgba(251,191,36,0.05)', border: '1px solid rgba(251,191,36,0.15)', borderRadius: 10, padding: 12 }}><div style={{ fontSize: 9, fontFamily: 'var(--font-mono)', color: 'var(--muted)', marginBottom: 4 }}>SUSPICIOUS</div><div style={{ fontSize: 22, fontWeight: 800, fontFamily: 'var(--font-mono)', color: '#fbbf24' }}>{s.suspicious}</div></div>
          </div>
          <div style={{ marginTop: 16 }}>
            <div style={{ fontSize: 11, color: 'var(--muted)', marginBottom: 8 }}>Ledger Integrity</div>
            <div style={{ height: 6, background: 'rgba(255,255,255,0.05)', borderRadius: 3, overflow: 'hidden' }}><div style={{ height: '100%', width: s.ledgerInt + '%', background: 'linear-gradient(90deg, #22c55e, #06b6d4)', borderRadius: 3 }} /></div>
            <div style={{ fontSize: 10, color: '#22c55e', fontFamily: 'var(--font-mono)', marginTop: 4 }}>{s.ledgerInt}% — SHA-256 hash chain verified</div>
          </div>
        </div>

        <div style={panel()}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <div className="card-title" style={{ margin: 0 }}>⚖️ Latest Disputes</div>
          </div>
          {[
            { user: 'Michael Davis', status: 'pending', type: 'Late Delivery', time: '07:33 PM', amount: '$1,200' },
            { user: 'Laura Kim', status: 'pending', type: 'Quality Issue', time: '07:50 PM', amount: '$480' },
            { user: 'Alex Wong', status: 'resolved', type: 'No Show', time: '07:03 PM', amount: '$350' },
            { user: 'Sara Chen', status: 'resolved', type: 'Payment Delay', time: '06:45 PM', amount: '$920' },
          ].map((d, i) => (
            <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: i < 3 ? '1px solid var(--border)' : 'none' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{ width: 30, height: 30, borderRadius: '50%', background: 'linear-gradient(135deg, var(--navy-3), var(--cyan))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 700, border: '1px solid var(--border-2)' }}>{d.user.charAt(0)}</div>
                <div><div style={{ fontSize: 12, fontWeight: 600 }}>{d.user}</div><div style={{ fontSize: 10, color: 'var(--muted)' }}>{d.type}</div></div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: 12, fontWeight: 700, fontFamily: 'var(--font-mono)', color: 'var(--gold-2)' }}>{d.amount}</div>
                <span style={{ fontSize: 8, fontFamily: 'var(--font-mono)', padding: '1px 6px', borderRadius: 999, background: d.status === 'pending' ? 'rgba(239,68,68,0.1)' : 'rgba(34,197,94,0.1)', color: d.status === 'pending' ? '#ef4444' : '#22c55e', border: `1px solid ${d.status === 'pending' ? 'rgba(239,68,68,0.2)' : 'rgba(34,197,94,0.2)'}` }}>{d.status}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: 20, marginBottom: 24 }}>
        <div style={panel()}>
          <div className="card-title" style={{ marginBottom: 16 }}>⚙️ System Health</div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            {[{ l: 'API Uptime', v: s.uptime + '%', c: '#22c55e' }, { l: 'Avg Response', v: s.avgMs + 'ms', c: '#06b6d4' }, { l: 'DB Connections', v: String(s.dbConn), c: '#fbbf24' }, { l: 'Fee Revenue', v: '$' + s.feeRev.toLocaleString(), c: 'var(--gold)' }].map((x, i) => (
              <div key={i} style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid var(--border)', borderRadius: 10, padding: 12, textAlign: 'center' }}><div style={{ fontSize: 9, fontFamily: 'var(--font-mono)', color: 'var(--muted)', letterSpacing: '0.1em', marginBottom: 4 }}>{x.l}</div><div style={{ fontSize: 20, fontWeight: 800, fontFamily: 'var(--font-mono)', color: x.c }}>{x.v}</div></div>
            ))}
          </div>
          <div style={{ marginTop: 16, padding: '10px 14px', background: 'rgba(255,255,255,0.02)', borderRadius: 10, border: '1px solid var(--border)' }}>
            <div style={{ fontSize: 10, color: 'var(--muted)', marginBottom: 4 }}>Infrastructure</div>
            <div style={{ fontSize: 11, color: 'var(--muted)', lineHeight: 1.8 }}><span style={{ color: 'var(--cyan)' }}>PostgreSQL</span> · <span style={{ color: '#ef4444' }}>Redis</span> · <span style={{ color: 'var(--muted)' }}>Cache</span> · <span style={{ color: 'var(--gold)' }}>AES-256</span> · <span style={{ color: '#a78bfa' }}>ES512</span></div>
          </div>
        </div>

        <div style={panel()}>
          <div className="card-title" style={{ marginBottom: 16 }}>🔔 Real-time Activity</div>
          <div style={{ maxHeight: 280, overflowY: 'auto' }}>
            <Activity text="New user registered: @ElectricMike" time="2 min ago" type="user" />
            <Activity text="Escrow #VTL-8842 funded — $1,200" time="5 min ago" type="escrow" />
            <Activity text="Job posted: Kitchen Remodel in Seattle" time="8 min ago" type="job" />
            <Activity text="Badge earned: @ProPlumber reached Gold" time="12 min ago" type="badge" />
            <Activity text="Dispute #D-0089 resolved — funds released" time="18 min ago" type="dispute" />
            <Activity text="TruScore update: 847 users recalculated" time="30 min ago" type="system" />
            <Activity text="New user registered: @DesignQueen" time="35 min ago" type="user" />
            <Activity text="Escrow #VTL-8841 released — $680" time="42 min ago" type="escrow" />
            <Activity text="Waitlist signup: +24 today" time="1h ago" type="system" />
          </div>
        </div>
      </div>

      <div style={{ ...panel(), borderColor: 'rgba(201,168,76,0.12)', marginBottom: 24 }}>
        <div className="card-title" style={{ marginBottom: 16 }}>💰 Escrow Overview</div>
        <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
          {[{ l: 'Active', v: s.escrowActive.toLocaleString(), c: 'var(--cyan)' }, { l: 'Released', v: s.escrowReleased.toLocaleString(), c: '#22c55e' }, { l: 'Disputed', v: String(s.escrowDisputed), c: '#ef4444' }, { l: 'Total Volume', v: '$' + (s.escrowVol / 1e6).toFixed(2) + 'M', c: 'var(--gold)' }, { l: '2.5% Fee Revenue', v: '$' + s.feeRev.toLocaleString(), c: 'var(--gold-2)' }].map((e, i) => (
            <div key={i} style={{ flex: 1, minWidth: 130, background: 'rgba(255,255,255,0.02)', border: '1px solid var(--border)', borderRadius: 10, padding: '12px 14px', textAlign: 'center' }}><div style={{ fontSize: 9, fontFamily: 'var(--font-mono)', color: 'var(--muted)', letterSpacing: '0.1em', marginBottom: 4 }}>{e.l.toUpperCase()}</div><div style={{ fontSize: 22, fontWeight: 800, fontFamily: 'var(--font-mono)', color: e.c }}>{e.v}</div></div>
          ))}
        </div>
      </div>
    </div>
  );
}
