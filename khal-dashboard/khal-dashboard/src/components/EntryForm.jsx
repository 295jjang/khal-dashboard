import { useState } from 'react';
import { fmt } from '../lib/data';

const FIELDS = [
  { id: 'date',      label: 'Date',              type: 'date',   placeholder: '' },
  { id: 'ira',       label: 'Merrill IRA ($)',    type: 'number', placeholder: '72000' },
  { id: 'robinhood', label: 'Robinhood ($)',      type: 'number', placeholder: '22000' },
  { id: 'boa',       label: 'BOA Cash ($)',       type: 'number', placeholder: '14000' },
  { id: 'chase',     label: 'Chase ($)',          type: 'number', placeholder: '1800' },
  { id: 'annuity',   label: 'N.A. Annuity ($)',   type: 'number', placeholder: '3650' },
  { id: 'k401',      label: '401K / Trans. ($)',  type: 'number', placeholder: '56000' },
  { id: 're',        label: 'Real Estate ($)',    type: 'number', placeholder: '82000' },
];

const today = new Date().toISOString().slice(0, 10);

export default function EntryForm({ entries, onAdd, onDelete }) {
  const [fields, setFields] = useState({ date: today, ira: '', robinhood: '', boa: '', chase: '', annuity: '', k401: '', re: '' });

  const total = ['ira','robinhood','boa','chase','annuity','k401','re']
    .reduce((s, k) => s + (parseFloat(fields[k]) || 0), 0);

  function handleChange(id, val) {
    setFields(f => ({ ...f, [id]: val }));
  }

  function handleAdd() {
    if (!fields.date) return alert('Please enter a date.');
    if (total === 0) return alert('Please enter at least one value.');
    onAdd({
      date: fields.date,
      ira: parseFloat(fields.ira) || 0,
      robinhood: parseFloat(fields.robinhood) || 0,
      boa: parseFloat(fields.boa) || 0,
      chase: parseFloat(fields.chase) || 0,
      annuity: parseFloat(fields.annuity) || 0,
      k401: parseFloat(fields.k401) || 0,
      re: parseFloat(fields.re) || 0,
      total,
    });
    setFields({ date: today, ira: '', robinhood: '', boa: '', chase: '', annuity: '', k401: '', re: '' });
  }

  return (
    <div style={{
      background: 'var(--bg-1)', border: '1px solid var(--border)',
      borderRadius: 'var(--radius-lg)', padding: '20px 20px',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
        <div style={{ fontSize: 12, color: 'var(--text-3)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Weekly Update</div>
        {total > 0 && (
          <div style={{ fontFamily: 'var(--mono)', fontSize: 14, color: 'var(--accent)' }}>Total: {fmt(total)}</div>
        )}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10, marginBottom: 14 }}>
        {FIELDS.map(f => (
          <div key={f.id}>
            <label style={{ display: 'block', fontSize: 11, color: 'var(--text-3)', marginBottom: 5, letterSpacing: '0.04em' }}>{f.label}</label>
            <input
              type={f.type}
              value={fields[f.id]}
              placeholder={f.placeholder}
              onChange={e => handleChange(f.id, e.target.value)}
              style={{
                width: '100%', height: 34, padding: '0 10px',
                background: 'var(--bg-2)', border: '1px solid var(--border)',
                borderRadius: 'var(--radius)', color: 'var(--text)', fontSize: 13,
                outline: 'none', transition: 'border-color 0.15s',
              }}
              onFocus={e => { e.target.style.borderColor = 'var(--accent)'; }}
              onBlur={e => { e.target.style.borderColor = 'var(--border)'; }}
            />
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', gap: 8 }}>
        <button onClick={handleAdd} style={{
          height: 34, padding: '0 16px', borderRadius: 'var(--radius)',
          background: 'var(--accent)', border: 'none', color: '#0a0b0d',
          fontSize: 13, fontWeight: 600, transition: 'opacity 0.15s',
        }}
          onMouseEnter={e => e.target.style.opacity = '0.85'}
          onMouseLeave={e => e.target.style.opacity = '1'}
        >
          + Add Entry
        </button>
        <button onClick={() => setFields({ date: today, ira: '', robinhood: '', boa: '', chase: '', annuity: '', k401: '', re: '' })}
          style={{
            height: 34, padding: '0 16px', borderRadius: 'var(--radius)',
            background: 'transparent', border: '1px solid var(--border)', color: 'var(--text-2)', fontSize: 13,
          }}>
          Clear
        </button>
      </div>

      {entries.length > 0 && (
        <div style={{ marginTop: 16, borderTop: '1px solid var(--border)', paddingTop: 14 }}>
          <div style={{ fontSize: 11, color: 'var(--text-3)', letterSpacing: '0.06em', marginBottom: 10 }}>SAVED ENTRIES</div>
          {[...entries].sort((a, b) => b.date.localeCompare(a.date)).map(e => (
            <div key={e.date} style={{
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              padding: '7px 0', borderBottom: '1px solid var(--border)', fontSize: 13,
            }}>
              <span style={{ fontFamily: 'var(--mono)', color: 'var(--text-2)' }}>{e.date}</span>
              <span style={{ fontFamily: 'var(--mono)', color: 'var(--accent)' }}>{fmt(e.total)}</span>
              <button onClick={() => onDelete(e.date)} style={{
                background: 'none', border: 'none', color: 'var(--text-3)', fontSize: 16, cursor: 'pointer', padding: '0 4px',
              }}>×</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
