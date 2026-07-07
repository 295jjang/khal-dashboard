import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, CartesianGrid } from 'recharts';
import { MILESTONES, fmtK, fmt } from '../lib/data';

function buildYoY(data) {
  const byYear = {};
  data.forEach(d => {
    const y = d.date.slice(0, 4);
    if (!byYear[y]) byYear[y] = { first: d.total, last: d.total };
    byYear[y].last = d.total;
    if (d.total < byYear[y].first || !byYear[y].firstSet) {
      byYear[y].first = d.total;
      byYear[y].firstSet = true;
    }
  });
  return Object.keys(byYear).sort().map((y, i, arr) => {
    const prev = i === 0 ? byYear[y].first : byYear[arr[i - 1]].last;
    return { year: y, gain: byYear[y].last - prev };
  });
}

const TooltipYoY = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  const v = payload[0].value;
  return (
    <div style={{ background: 'var(--bg-2)', border: '1px solid var(--border)', borderRadius: 8, padding: '8px 12px', fontFamily: 'var(--mono)', fontSize: 13 }}>
      <div style={{ color: 'var(--text-3)', marginBottom: 2 }}>{label}</div>
      <div style={{ color: v >= 0 ? 'var(--green)' : 'var(--red)', fontWeight: 600 }}>{fmt(v)}</div>
    </div>
  );
};

export default function BottomPanel({ data }) {
  const yoy = buildYoY(data);

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 16 }}>
      {/* YoY */}
      <div style={{ background: 'var(--bg-1)', border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)', padding: '18px 16px 12px' }}>
        <div style={{ fontSize: 12, color: 'var(--text-3)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 14 }}>Year-over-Year Growth</div>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={yoy} margin={{ top: 4, right: 4, bottom: 0, left: 0 }}>
            <CartesianGrid vertical={false} />
            <XAxis dataKey="year" tick={{ fill: '#555d72', fontSize: 11, fontFamily: 'var(--mono)' }} tickLine={false} axisLine={false} />
            <YAxis tick={{ fill: '#555d72', fontSize: 11, fontFamily: 'var(--mono)' }} tickLine={false} axisLine={false} tickFormatter={fmtK} width={52} />
            <Tooltip content={<TooltipYoY />} />
            <Bar dataKey="gain" radius={[4, 4, 0, 0]} barSize={28}>
              {yoy.map((d, i) => (
                <Cell key={i} fill={d.gain >= 0 ? 'rgba(104,211,145,0.75)' : 'rgba(252,129,129,0.75)'} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Milestones */}
      <div style={{ background: 'var(--bg-1)', border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)', padding: '18px 18px', overflowY: 'auto', maxHeight: 280 }}>
        <div style={{ fontSize: 12, color: 'var(--text-3)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 14 }}>Milestones</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          {(() => {
            const cur = data[data.length - 1]?.total || 0;
            let nextFound = false;
            return MILESTONES.map(m => {
              const hit = data.find(d => d.total >= m.amt);
              const isNext = !hit && !nextFound;
              if (isNext) nextFound = true;
              const pct = hit ? 100 : Math.round(cur / m.amt * 100);
              if (hit) return (
                <div key={m.amt} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '7px 10px', borderRadius: 6, background: 'var(--green-dim)' }}>
                  <span style={{ color: 'var(--green)', fontSize: 14 }}>✓</span>
                  <span style={{ fontSize: 13, fontWeight: 500, color: 'var(--green)', fontFamily: 'var(--mono)' }}>{m.label}</span>
                  <span style={{ marginLeft: 'auto', fontSize: 11, color: 'var(--text-3)' }}>{hit.date.slice(0, 7)}</span>
                </div>
              );
              if (isNext) return (
                <div key={m.amt} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '7px 10px', borderRadius: 6, background: 'var(--accent-dim)', border: '1px solid var(--border-accent)' }}>
                  <span style={{ color: 'var(--accent)', fontSize: 14 }}>◎</span>
                  <span style={{ fontSize: 13, fontWeight: 500, color: 'var(--accent)', fontFamily: 'var(--mono)' }}>{m.label}</span>
                  <span style={{ marginLeft: 'auto', fontSize: 11, color: 'var(--accent)' }}>{pct}%</span>
                </div>
              );
              return (
                <div key={m.amt} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '7px 10px', borderRadius: 6 }}>
                  <span style={{ color: 'var(--text-3)', fontSize: 14 }}>○</span>
                  <span style={{ fontSize: 13, color: 'var(--text-3)', fontFamily: 'var(--mono)' }}>{m.label}</span>
                </div>
              );
            });
          })()}
        </div>
      </div>
    </div>
  );
}
