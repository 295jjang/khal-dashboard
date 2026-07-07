import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { fmtK, fmt } from '../lib/data';

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: 'var(--bg-2)', border: '1px solid var(--border-accent)',
      borderRadius: 8, padding: '10px 14px', fontFamily: 'var(--mono)', fontSize: 13,
    }}>
      <div style={{ color: 'var(--text-3)', marginBottom: 4 }}>{label}</div>
      <div style={{ color: 'var(--accent)', fontWeight: 600 }}>{fmt(payload[0].value)}</div>
    </div>
  );
};

export default function TotalChart({ data }) {
  return (
    <div style={{
      background: 'var(--bg-1)', border: '1px solid var(--border)',
      borderRadius: 'var(--radius-lg)', padding: '18px 16px 12px', marginBottom: 16,
    }}>
      <div style={{ fontSize: 12, color: 'var(--text-3)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 14 }}>
        Total Asset Progression
      </div>
      <ResponsiveContainer width="100%" height={240}>
        <AreaChart data={data} margin={{ top: 4, right: 4, bottom: 0, left: 0 }}>
          <defs>
            <linearGradient id="totalGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#63b3ed" stopOpacity={0.2} />
              <stop offset="100%" stopColor="#63b3ed" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid vertical={false} />
          <XAxis dataKey="date" tick={{ fill: '#555d72', fontSize: 11, fontFamily: 'var(--mono)' }}
            tickLine={false} axisLine={false} interval="preserveStartEnd"
            tickFormatter={d => d.slice(0, 7)} />
          <YAxis tick={{ fill: '#555d72', fontSize: 11, fontFamily: 'var(--mono)' }}
            tickLine={false} axisLine={false} tickFormatter={fmtK} width={56} />
          <Tooltip content={<CustomTooltip />} />
          <Area type="monotone" dataKey="total" stroke="#63b3ed" strokeWidth={2}
            fill="url(#totalGrad)" dot={false} activeDot={{ r: 4, fill: '#63b3ed', strokeWidth: 0 }} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
