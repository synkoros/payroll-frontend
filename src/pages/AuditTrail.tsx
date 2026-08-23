import { useState } from 'react';
import { Search, RefreshCw, Calculator, CheckCircle, CreditCard, Edit, Settings } from 'lucide-react';
import { auditTrail } from '../data';

const typeIcon = (type: string) => {
  if (type === 'calculation') return <Calculator size={14} color="#2196F3" />;
  if (type === 'approval') return <CheckCircle size={14} color="#16A34A" />;
  if (type === 'payment') return <CreditCard size={14} color="#7C3AED" />;
  if (type === 'correction') return <Edit size={14} color="#F59E0B" />;
  return <Settings size={14} color="#9CA3AF" />;
};

const typeBg = (type: string) => {
  if (type === 'calculation') return '#EFF6FF';
  if (type === 'approval') return '#F0FDF4';
  if (type === 'payment') return '#F5F3FF';
  if (type === 'correction') return '#FEF3C7';
  return '#F9FAFB';
};

export default function AuditTrail() {
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');

  const filtered = auditTrail.filter(e =>
    (typeFilter === 'all' || e.type === typeFilter) &&
    (e.action.toLowerCase().includes(search.toLowerCase()) ||
      (e.employee_name || '').toLowerCase().includes(search.toLowerCase()) ||
      e.user.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div>
        <h1 style={{ fontSize: 22, fontWeight: 700, color: '#172033', margin: 0 }}>Audit Trail</h1>
        <p style={{ fontSize: 13, color: '#667085', margin: '4px 0 0' }}>Complete log of all payroll actions · Shrawan 2083</p>
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
        <div style={{ flex: 1, position: 'relative' }}>
          <Search size={14} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: '#9CA3AF' }} />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search actions, employees, users..."
            style={{ width: '100%', padding: '9px 12px 9px 34px', border: '1px solid #E5E7EB', borderRadius: 8, fontSize: 13, outline: 'none', background: '#fff', color: '#172033' }}
          />
        </div>
        <div style={{ display: 'flex', gap: 6 }}>
          {['all', 'calculation', 'approval', 'payment', 'correction', 'system'].map(t => (
            <button key={t} onClick={() => setTypeFilter(t)}
              style={{ padding: '7px 12px', border: 'none', borderRadius: 100, fontSize: 12, fontWeight: 500, cursor: 'pointer', textTransform: 'capitalize',
                background: typeFilter === t ? '#172033' : '#fff',
                color: typeFilter === t ? '#fff' : '#374151',
                boxShadow: typeFilter === t ? 'none' : '0 0 0 1px #E5E7EB' }}>
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Timeline */}
      <div style={{ background: '#fff', border: '1px solid #E5E7EB', borderRadius: 12, overflow: 'hidden' }}>
        <div style={{ padding: '16px 24px', borderBottom: '1px solid #E5E7EB', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: 13, fontWeight: 600, color: '#172033' }}>{filtered.length} entries</span>
          <button style={{ display: 'flex', alignItems: 'center', gap: 5, padding: '7px 12px', border: '1px solid #E5E7EB', borderRadius: 7, background: '#fff', fontSize: 12, cursor: 'pointer', color: '#374151' }}>
            <RefreshCw size={13} /> Export Log
          </button>
        </div>
        <div style={{ padding: '20px 24px' }}>
          {filtered.map((entry, i) => (
            <div key={entry.id} style={{ display: 'flex', gap: 16, position: 'relative' }}>
              {i < filtered.length - 1 && (
                <div style={{ position: 'absolute', left: 16, top: 32, width: 2, height: 'calc(100% - 8px)', background: '#F3F4F6', zIndex: 0 }} />
              )}
              <div style={{ width: 32, height: 32, borderRadius: '50%', flexShrink: 0, zIndex: 1, background: typeBg(entry.type), display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid #E5E7EB' }}>
                {typeIcon(entry.type)}
              </div>
              <div style={{ paddingBottom: 24, flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 4 }}>
                  <div>
                    <span style={{ fontSize: 13, fontWeight: 600, color: '#172033' }}>{entry.action}</span>
                    {entry.employee_name && (
                      <span style={{ fontSize: 12, color: '#9CA3AF', marginLeft: 8 }}>· {entry.employee_name}</span>
                    )}
                  </div>
                  <span style={{ fontSize: 11, color: '#9CA3AF', whiteSpace: 'nowrap', marginLeft: 16, flexShrink: 0 }}>{entry.timestamp}</span>
                </div>
                <div style={{ fontSize: 12, color: '#374151', marginBottom: 4 }}>{entry.details}</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <div style={{ width: 18, height: 18, borderRadius: '50%', background: '#E5E7EB', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 9, fontWeight: 700, color: '#667085' }}>
                    {entry.user[0]}
                  </div>
                  <span style={{ fontSize: 12, color: '#667085' }}>{entry.user}</span>
                  <span style={{ fontSize: 11, color: '#9CA3AF' }}>·</span>
                  <span style={{ fontSize: 11, color: '#9CA3AF' }}>{entry.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
