import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { SERIES, fmtK, fmt } from '../lib/data';

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: 'var(--bg-2)', border: '1px solid var(--border)',
      borderRadius: 8, padding: '10px 14px', fontFamily: 'var(--mono)', fontSize: 12, minWidth: 160,
    }}>
      <div style={{ color: 'var(--text-3)', marginBottom: 6 }}>{label}</div>
      {payload.map(p => (
        <div key={p.dataKey} style={{ display: 'flex', justifyContent: 'space-between', gap: 16, marginBottom: 2 }}>
          <span style={{ color: p.color }}>{SERIES.find(s => s.key === p.dataKey)?.label}</span>
          <span style={{ color: 'var(--text)' }}>{fmt(p.value)}</span>
        </div>
      ))}
    </div>
  );
};

export default function BreakdownPanel({ data }) {
  const last = data[data.length - 1];
  const total = last ? SERIES.reduce((s, sr) => s + (last[sr.key] || 0), 0) : 0;
  const items = SERIES.map(s => ({ ...s, val: last ? (last[s.key] || 0) : 0 }))
    .sort((a, b) => b.val - a.val);

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 16 }}>
      {/* Breakdown chart */}
      <div style={{
        background: 'var(--bg-1)', border: '1px solid var(--border)',
        borderRadius: 'var(--radius-lg)', padding: '18px 16px 12px',
      }}>
        <div style={{ fontSize: 12, color: 'var(--text-3)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 8 }}>Account Breakdown</div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px 12px', marginBottom: 12 }}>
          {SERIES.slice(0,5).map(s => (
            <span key={s.key} style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 11, color: 'var(--text-2)' }}>
              <span style={{ width: 8, height: 8, borderRadius: 2, background: s.color, display: 'inline-block' }} />
              {s.label}
            </span>
          ))}
        </div>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={data} margin={{ top: 4, right: 4, bottom: 0, left: 0 }}>
            <CartesianGrid vertical={false} />
            <XAxis dataKey="date" tick={{ fill: '#555d72', fontSize: 10, fontFamily: 'var(--mono)' }}
              tickLine={false} axisLine={false} interval="preserveStartEnd"
              tickFormatter={d => d.slice(0, 7)} />
            <YAxis tick={{ fill: '#555d72', fontSize: 10, fontFamily: 'var(--mono)' }}
              tickLine={false} axisLine={false} tickFormatter={fmtK} width={48} />
            <Tooltip content={<CustomTooltip />} />
            {SERIES.slice(0, 5).map(s => (
              <Line key={s.key} type="monotone" dataKey={s.key} stroke={s.color}
                strokeWidth={1.5} dot={false} activeDot={{ r: 3, strokeWidth: 0 }} />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Allocation */}
      <div style={{
        background: 'var(--bg-1)', border: '1px solid var(--border)',
        borderRadius: 'var(--radius-lg)', padding: '18px 18px',
      }}>
        <div style={{ fontSize: 12, color: 'var(--text-3)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 14 }}>Current Allocation</div>
        <div style={{ display: 'flex', height: 8, borderRadius: 4, overflow: 'hidden', marginBottom: 18 }}>
          {items.filter(i => i.val > 0).map(i => (
            <div key={i.key} style={{ flex: i.val, background: i.color, minWidth: i.val > 0 ? 2 : 0 }} />
          ))}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
          {items.filter(i => i.val > 0).map(i => (
            <div key={i.key} style={{
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              padding: '8px 0', borderBottom: '1px solid var(--border)',
            }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: 'var(--text-2)' }}>
                <span style={{ width: 8, height: 8, borderRadius: 2, background: i.color, flexShrink: 0 }} />
                {i.label}
              </span>
              <span style={{ fontFamily: 'var(--mono)', fontSize: 13, color: 'var(--text)' }}>
                {fmt(i.val)}
                <span style={{ color: 'var(--text-3)', marginLeft: 8 }}>{Math.round(i.val / total * 100)}%</span>
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
