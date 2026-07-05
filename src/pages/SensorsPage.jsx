import SensorCard        from '../components/SensorCard';
import SensorTrendsChart from '../components/SensorTrendsChart';
import { sensorCards }  from '../data/mockData';

export default function SensorsPage() {
  const normal   = sensorCards.filter(c => c.status === 'green').length;
  const warning  = sensorCards.filter(c => c.status === 'yellow').length;
  const critical = sensorCards.filter(c => c.status === 'red').length;

  return (
    <div className="space-y-6">
      <div style={{ borderBottom: '1px solid var(--t-border)', paddingBottom: '0.75rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '4px' }}>
          <span style={{ background: '#059669', color: '#fff', fontSize: '9px', fontWeight: 800, letterSpacing: '0.1em', padding: '2px 7px', borderRadius: '3px' }}>LIVE</span>
          <span style={{ fontSize: '11px', color: 'var(--t-text-4)' }}>Real-time telemetry · Refreshed every 2s</span>
        </div>
        <h1 style={{ margin: 0, fontSize: '1.5rem', fontWeight: 800, color: 'var(--t-text-1)' }}>LIVE SENSORS</h1>
      </div>

      <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
        {[
          { label: 'Normal',   count: normal,   dot: '#059669', text: '#059669' },
          { label: 'Warning',  count: warning,  dot: '#d97706', text: '#d97706' },
          { label: 'Critical', count: critical, dot: '#dc2626', text: '#dc2626' },
        ].map(({ label, count, dot, text }) => (
          <div key={label} style={{ background: 'var(--t-bg-card)', border: '1px solid var(--t-border)', borderRadius: '6px', padding: '0.5rem 1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span style={{ width: 9, height: 9, borderRadius: '50%', background: dot, display: 'inline-block' }} />
            <span style={{ fontSize: '1.1rem', fontWeight: 800, color: text }}>{count}</span>
            <span style={{ fontSize: '12px', color: 'var(--t-text-3)' }}>{label}</span>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
        {sensorCards.map(card => <SensorCard key={card.id} {...card} large />)}
      </div>

      <div style={{ background: 'var(--t-bg-card)', border: '1px solid var(--t-border)', borderRadius: '6px', overflow: 'hidden' }}>
        <SensorTrendsChart fullHeight />
      </div>
    </div>
  );
}
