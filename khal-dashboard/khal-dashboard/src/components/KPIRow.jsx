import { fmt } from '../lib/data';

export default function KPIRow({ data, filtered }) {
  if (!data.length) return null;
  const last = data[data.length - 1];
  const first = filtered[0] || data[0];
  const allTimeHigh = Math.max(...data.map(d => d.total));
  const prevYear = [...data].reverse().find(d => d.date < `${new Date().getFullYear()}-01-01`);
  const ytd = last.total - (prevYear?.total || first.total);
  const totalGain = last.total - data[0].total;
  const pct = ((totalGain / data[0].total) * 100).toFixed(1);

  const kpis = [
    { label: 'Total Assets',    val: fmt(last.total),   sub: null },
    { label: 'All-Time Gain',   val: fmt(totalGain),    sub: `${pct}%`, pos: totalGain >= 0 },
    { label: 'YTD Change',      val: fmt(ytd),          sub: null, pos: ytd >= 0 },
    { label: 'All-Time High',   val: fmt(allTimeHigh),  sub: null },
  ];

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10, marginBottom: 20 }}>
      {kpis.map(k => (
        <div key={k.label} style={{
          background: 'var(--bg-1)',
          border: '1px solid var(--border)',
          borderRadius: 'var(--radius-lg)',
          padding: '16px 18px',
        }}>
          <div style={{ fontSize: 11, color: 'var(--text-3)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 6 }}>{k.label}</div>
          <div style={{ fontSize: 22, fontWeight: 600, fontFamily: 'var(--mono)', color: 'var(--text)', lineHeight: 1.1 }}>{k.val}</div>
          {k.sub && (
            <div style={{ fontSize: 12, marginTop: 4, color: k.pos ? 'var(--green)' : 'var(--red)' }}>
              {k.pos ? '▲' : '▼'} {k.sub}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
