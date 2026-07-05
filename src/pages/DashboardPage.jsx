import StatsCard from '../components/StatsCard';
import { statsCards } from '../data/mockData';

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div style={{ borderBottom: '1px solid var(--t-border)', paddingBottom: '0.75rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '4px' }}>
          <span style={{ background: '#ef4444', color: '#fff', fontSize: '9px', fontWeight: 800, letterSpacing: '0.1em', padding: '2px 7px', borderRadius: '3px' }}>LIVE</span>
          <span style={{ fontSize: '11px', color: 'var(--t-text-4)' }}>GE9X-105B1A · Engine #4</span>
        </div>
        <h1 style={{ margin: 0, fontSize: '1.5rem', fontWeight: 800, color: 'var(--t-text-1)' }}>ADMIN DASHBOARD</h1>
      </div>

      {/* KPI cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {statsCards.map(card => <StatsCard key={card.id} {...card} />)}
      </div>

      {/* System status + Engine info */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        <div style={{ background: 'var(--t-bg-card)', border: '1px solid var(--t-border)', borderRadius: '6px', padding: '1.1rem 1.25rem' }}>
          <h3 style={{ margin: '0 0 0.75rem', fontSize: '11px', fontWeight: 700, color: 'var(--t-text-2)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>System Status</h3>
          {[
            { label: 'Overall Health', value: 'Good',       dot: '#059669', text: '#059669', desc: 'All primary systems nominal' },
            { label: 'Active Alerts',  value: '2 Warnings', dot: '#d97706', text: '#d97706', desc: 'Vibration & temperature elevated' },
            { label: 'Next Service',   value: 'In 320 hrs', dot: '#2563eb', text: '#2563eb', desc: 'Bearing assembly inspection due' },
            { label: 'AI Confidence',  value: '94%',        dot: '#059669', text: '#059669', desc: 'Model last updated today' },
          ].map(({ label, value, dot, text, desc }) => (
            <div key={label} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', padding: '0.65rem 0', borderBottom: '1px solid var(--t-separator)' }}>
              <span style={{ width: 9, height: 9, borderRadius: '50%', background: dot, marginTop: 4, flexShrink: 0, display: 'inline-block' }} />
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ fontSize: '13px', color: 'var(--t-text-3)' }}>{label}</span>
                  <span style={{ fontSize: '13px', fontWeight: 700, color: text }}>{value}</span>
                </div>
                <p style={{ margin: '2px 0 0', fontSize: '11px', color: 'var(--t-text-4)' }}>{desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div style={{ background: 'var(--t-bg-card)', border: '1px solid var(--t-border)', borderRadius: '6px', padding: '1.1rem 1.25rem' }}>
          <h3 style={{ margin: '0 0 0.75rem', fontSize: '11px', fontWeight: 700, color: 'var(--t-text-2)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Engine Information</h3>
          <div className="grid grid-cols-2 gap-4">
            {[
              { label: 'Model',         value: 'GE9X-105B1A'      },
              { label: 'Engine ID',     value: 'ENG-004'           },
              { label: 'Fleet',         value: 'Boeing 777X'       },
              { label: 'Total Hours',   value: '14,832 hrs'        },
              { label: 'Last Overhaul', value: '2024-09-12'        },
              { label: 'Cycles',        value: '3,211'             },
              { label: 'Thrust Class',  value: '105,000 lbf'       },
              { label: 'Data Source',   value: 'Digital Twin v3.1' },
            ].map(({ label, value }) => (
              <div key={label}>
                <p style={{ margin: 0, fontSize: '10px', color: 'var(--t-text-4)', marginBottom: '2px' }}>{label}</p>
                <p style={{ margin: 0, fontSize: '13px', fontWeight: 600, color: 'var(--t-text-1)' }}>{value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick links */}
      <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-5 gap-3">
        {[
          { label: 'Live Sensors',  sub: '1 Critical',   accent: '#ef4444', to: '/sensors'     },
          { label: 'Analytics',     sub: 'View trends',  accent: '#2563eb', to: '/analytics'   },
          { label: 'Digital Twin',  sub: 'Engine model', accent: '#2563eb', to: '/twin'        },
          { label: 'Maintenance',   sub: '2 Warnings',   accent: '#d97706', to: '/maintenance' },
          { label: 'Alerts',        sub: '4 Today',      accent: '#d97706', to: '/alerts'      },
        ].map(({ label, sub, accent, to }) => (
          <a key={to} href={to} style={{
            background: 'var(--t-bg-card)', border: `1px solid var(--t-border)`,
            borderTop: `3px solid ${accent}`, borderRadius: '6px',
            padding: '0.85rem 1rem', textDecoration: 'none', display: 'block',
          }}
          onMouseEnter={e => e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.12)'}
          onMouseLeave={e => e.currentTarget.style.boxShadow = 'none'}>
            <p style={{ margin: 0, fontSize: '13px', fontWeight: 700, color: 'var(--t-text-1)' }}>{label}</p>
            <p style={{ margin: '3px 0 0', fontSize: '11px', fontWeight: 600, color: accent }}>{sub}</p>
          </a>
        ))}
      </div>
    </div>
  );
}
