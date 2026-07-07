import { useState, useMemo } from 'react';
import { getAllData, filterRange, loadEntries, saveEntries } from './lib/data';
import KPIRow from './components/KPIRow';
import TotalChart from './components/TotalChart';
import BreakdownPanel from './components/BreakdownPanel';
import BottomPanel from './components/BottomPanel';
import EntryForm from './components/EntryForm';

const RANGES = [
  { id: 'all', label: 'All time' },
  { id: '3y',  label: '3 years' },
  { id: '1y',  label: '1 year'  },
  { id: '6m',  label: '6 months'},
];

export default function App() {
  const [range, setRange] = useState('all');
  const [entries, setEntries] = useState(loadEntries);

  const allData = useMemo(() => getAllData(entries), [entries]);
  const filtered = useMemo(() => filterRange(allData, range), [allData, range]);

  function addEntry(e) {
    const updated = entries.filter(x => x.date !== e.date);
    updated.push(e);
    setEntries(updated);
    saveEntries(updated);
  }

  function deleteEntry(date) {
    const updated = entries.filter(x => x.date !== date);
    setEntries(updated);
    saveEntries(updated);
  }

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)', padding: '0 0 40px' }}>
      {/* Header */}
      <div style={{
        borderBottom: '1px solid var(--border)',
        padding: '18px 24px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        position: 'sticky', top: 0, background: 'var(--bg)', zIndex: 10,
        backdropFilter: 'blur(8px)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{
            width: 28, height: 28, borderRadius: 6,
            background: 'linear-gradient(135deg, var(--accent), var(--purple))',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 12, fontWeight: 700, color: '#fff', fontFamily: 'var(--mono)',
          }}>K</div>
          <div>
            <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text)', lineHeight: 1.1 }}>KHAL Financial</div>
            <div style={{ fontSize: 11, color: 'var(--text-3)', fontFamily: 'var(--mono)' }}>Asset Tracker · Kyuho Andrew Lee</div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 4 }}>
          {RANGES.map(r => (
            <button key={r.id} onClick={() => setRange(r.id)} style={{
              height: 30, padding: '0 12px', borderRadius: 6, border: 'none', cursor: 'pointer',
              background: range === r.id ? 'var(--bg-3)' : 'transparent',
              color: range === r.id ? 'var(--text)' : 'var(--text-3)',
              fontSize: 12, fontWeight: range === r.id ? 500 : 400,
              transition: 'all 0.15s',
            }}>
              {r.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main content */}
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '24px 24px 0' }}>
        <KPIRow data={allData} filtered={filtered} />
        <TotalChart data={filtered} />
        <BreakdownPanel data={filtered} />
        <BottomPanel data={allData} />
        <EntryForm entries={entries} onAdd={addEntry} onDelete={deleteEntry} />
      </div>

      <div style={{ textAlign: 'center', marginTop: 32, fontSize: 11, color: 'var(--text-3)', fontFamily: 'var(--mono)' }}>
        Data from KHAL_Budget.xlsx · Feb 2021 – present · Weekly entries saved to browser
      </div>
    </div>
  );
}
