import { useState } from 'react';
import { AlertCircle, AlertTriangle, Info, CheckCircle, MessageSquare, RotateCcw, X, ShieldCheck } from 'lucide-react';
import StatusBadge from '../components/StatusBadge';
import { useStore } from '../store';
import type { Anomaly } from '../types';

const fmt = (n: number) => `NPR ${n.toLocaleString('en-IN')}`;

const levelConfig = {
  critical: { icon: <AlertCircle size={16} />, border: '#FCA5A5', bg: '#FEF2F2', tagBg: '#FEE2E2', tagText: '#B91C1C', dot: '#DC2626' },
  warning:  { icon: <AlertTriangle size={16} />, border: '#FDE68A', bg: '#FFFBEB', tagBg: '#FEF3C7', tagText: '#92400E', dot: '#F59E0B' },
  review:   { icon: <Info size={16} />, border: '#DDD6FE', bg: '#F5F3FF', tagBg: '#EDE9FE', tagText: '#5B21B6', dot: '#7C3AED' },
};

const catLabels: Record<string, string> = {
  ot: 'Overtime', attendance: 'Attendance', salary: 'Salary',
  tax: 'Tax', deduction: 'Deduction', missing: 'Missing Data', unusual: 'Unusual Change',
};

const filterGroups = [
  { id: 'all', label: 'All' },
  { id: 'critical', label: 'Critical', color: '#DC2626', bg: '#FEE2E2' },
  { id: 'warning',  label: 'Warning',  color: '#D97706', bg: '#FEF3C7' },
  { id: 'review',   label: 'Review',   color: '#7C3AED', bg: '#EDE9FE' },
  { id: 'ot',         label: 'OT' },
  { id: 'attendance', label: 'Attendance' },
  { id: 'salary',     label: 'Salary' },
  { id: 'missing',    label: 'Missing Data' },
  { id: 'unusual',    label: 'Unusual' },
];

export default function Anomalies() {
  const { anomalies, setAnomalyStatus } = useStore();
  const [filter, setFilter] = useState('all');
  const [selected, setSelected] = useState<Anomaly | null>(null);
  const [comment, setComment] = useState('');

  const open = anomalies.filter(a => a.status === 'open');
  const visible = open.filter(a => {
    if (filter === 'all') return true;
    if (['critical', 'warning', 'review'].includes(filter)) return a.level === filter;
    return a.category === filter;
  });

  const resolve = (id: string) => { setAnomalyStatus(id, 'resolved'); setSelected(null); };
  const ignore  = (id: string) => { setAnomalyStatus(id, 'ignored'); setSelected(null); };

  const critical = open.filter(a => a.level === 'critical').length;
  const warning  = open.filter(a => a.level === 'warning').length;
  const review   = open.filter(a => a.level === 'review').length;

  return (
    <>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        {/* Header */}
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 800, color: '#172033', margin: 0, letterSpacing: '-0.3px' }}>Payroll Anomalies</h1>
          <p style={{ fontSize: 13, color: '#667085', margin: '4px 0 0' }}>Shrawan 2083 · {open.length} issues require attention before approval</p>
        </div>

        {/* Summary bar */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10 }}>
          {[
            { label: 'Total Issues', value: open.length, bg: '#fff', border: '#E5E7EB', color: '#172033', sub: 'Open' },
            { label: 'Critical',     value: critical,    bg: '#FEF2F2', border: '#FCA5A5', color: '#DC2626', sub: 'Must fix before approval' },
            { label: 'Warnings',     value: warning,     bg: '#FFFBEB', border: '#FDE68A', color: '#D97706', sub: 'Recommended fix' },
            { label: 'For Review',   value: review,      bg: '#F5F3FF', border: '#DDD6FE', color: '#7C3AED', sub: 'HR discretion' },
          ].map(item => (
            <div key={item.label} style={{ background: item.bg, border: `1px solid ${item.border}`, borderRadius: 12, padding: '16px 18px' }}>
              <div style={{ fontSize: 11, color: '#667085', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em' }}>{item.label}</div>
              <div style={{ display: 'flex', alignItems: 'flex-end', gap: 8, marginTop: 6 }}>
                <div style={{ fontSize: 30, fontWeight: 900, color: item.color, lineHeight: 1 }}>{item.value}</div>
                {item.label === 'Critical' && item.value > 0 && (
                  <span className="pulse-dot" style={{ marginBottom: 6 }} />
                )}
              </div>
              <div style={{ fontSize: 11, color: '#9CA3AF', marginTop: 4 }}>{item.sub}</div>
            </div>
          ))}
        </div>

        {/* Empty state */}
        {open.length === 0 && (
          <div style={{ background: '#F0FDF4', border: '1px solid #BBF7D0', borderRadius: 14, padding: 48, textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 56, height: 56, borderRadius: '50%', background: '#DCFCE7', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <ShieldCheck size={26} color="#16A34A" />
            </div>
            <div style={{ fontSize: 18, fontWeight: 700, color: '#15803D' }}>No anomalies detected!</div>
            <div style={{ fontSize: 14, color: '#16A34A' }}>Payroll is healthy and ready for approval.</div>
          </div>
        )}

        {/* Filter chips */}
        {open.length > 0 && (
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center' }}>
            <span style={{ fontSize: 12, color: '#9CA3AF', fontWeight: 500, marginRight: 2 }}>Filter:</span>
            {filterGroups.map(f => (
              <button key={f.id} onClick={() => setFilter(f.id)}
                style={{
                  padding: '5px 12px', borderRadius: 100, fontSize: 12, fontWeight: 500, cursor: 'pointer', border: 'none',
                  background: filter === f.id ? '#172033' : (f.bg || '#F3F4F6'),
                  color: filter === f.id ? '#fff' : (f.color || '#374151'),
                  transition: 'all 0.12s',
                }}>
                {f.label}
                {f.id === 'critical' && critical > 0 && ` (${critical})`}
                {f.id === 'warning'  && warning  > 0 && ` (${warning})`}
                {f.id === 'review'   && review   > 0 && ` (${review})`}
                {f.id === 'all'      && ` (${open.length})`}
              </button>
            ))}
          </div>
        )}

        {/* Anomaly cards */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {visible.map(anomaly => {
            const cfg = levelConfig[anomaly.level];
            return (
              <div key={anomaly.id}
                onClick={() => setSelected(anomaly)}
                style={{ border: `1px solid ${cfg.border}`, background: cfg.bg, borderRadius: 12, padding: '16px 20px', cursor: 'pointer', transition: 'box-shadow 0.15s, transform 0.12s' }}
                onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.boxShadow = '0 6px 20px rgba(0,0,0,0.08)'; (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-1px)'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.boxShadow = 'none'; (e.currentTarget as HTMLDivElement).style.transform = 'translateY(0)'; }}>
                <div style={{ display: 'flex', gap: 12 }}>
                  <div style={{ position: 'relative', flexShrink: 0, marginTop: 1 }}>
                    <span style={{ color: cfg.dot }}>{cfg.icon}</span>
                    {anomaly.level === 'critical' && (
                      <span style={{ position: 'absolute', top: -2, right: -2, width: 7, height: 7, borderRadius: '50%', background: '#DC2626', animation: 'pulse-ring 1.6s ease-out infinite' }} />
                    )}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginBottom: 4 }}>
                      <span style={{ fontSize: 14, fontWeight: 700, color: '#172033' }}>{anomaly.title}</span>
                      <span style={{ background: cfg.tagBg, color: cfg.tagText, fontSize: 10, fontWeight: 700, padding: '2px 8px', borderRadius: 100, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                        {anomaly.level}
                      </span>
                      <span style={{ background: '#F3F4F6', color: '#6B7280', fontSize: 10, fontWeight: 500, padding: '2px 8px', borderRadius: 100 }}>
                        {catLabels[anomaly.category] || anomaly.category}
                      </span>
                    </div>
                    <div style={{ fontSize: 12, fontWeight: 500, color: '#374151', marginBottom: 6 }}>
                      {anomaly.employee_name} · <span style={{ color: '#9CA3AF', fontWeight: 400 }}>{anomaly.department}</span>
                    </div>
                    <div style={{ fontSize: 12, color: '#667085', marginBottom: anomaly.expected_label ? 12 : 0 }}>{anomaly.description}</div>
                    {anomaly.expected_label && anomaly.actual_label && (
                      <div style={{ display: 'flex', gap: 8 }}>
                        <div style={{ flex: 1, background: 'rgba(22,163,74,0.08)', border: '1px solid rgba(22,163,74,0.2)', borderRadius: 8, padding: '9px 12px' }}>
                          <div style={{ fontSize: 10, fontWeight: 700, color: '#15803D', textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: 3 }}>Expected</div>
                          <div style={{ fontSize: 12, color: '#172033', fontWeight: 500 }}>{anomaly.expected_label}</div>
                        </div>
                        <div style={{ flex: 1, background: 'rgba(220,38,38,0.06)', border: '1px solid rgba(220,38,38,0.18)', borderRadius: 8, padding: '9px 12px' }}>
                          <div style={{ fontSize: 10, fontWeight: 700, color: '#B91C1C', textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: 3 }}>Calculated</div>
                          <div style={{ fontSize: 12, color: '#172033', fontWeight: 500 }}>{anomaly.actual_label}</div>
                        </div>
                        {anomaly.difference && (
                          <div style={{ background: '#FFF7ED', border: '1px solid #FDE68A', borderRadius: 8, padding: '9px 14px', display: 'flex', flexDirection: 'column', justifyContent: 'center', minWidth: 110 }}>
                            <div style={{ fontSize: 10, fontWeight: 700, color: '#D97706', textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: 3 }}>Difference</div>
                            <div style={{ fontSize: 13, fontWeight: 800, color: '#D97706' }}>
                              {anomaly.difference > 100 ? fmt(anomaly.difference) : `${anomaly.difference} ${anomaly.category === 'ot' ? 'hrs' : ''}`}
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                  <button onClick={e => { e.stopPropagation(); setSelected(anomaly); }}
                    style={{ alignSelf: 'flex-start', background: '#fff', border: '1px solid #E5E7EB', borderRadius: 8, padding: '7px 14px', fontSize: 12, fontWeight: 600, cursor: 'pointer', color: '#374151', flexShrink: 0, whiteSpace: 'nowrap' }}>
                    Review →
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Detail Panel */}
      {selected && (() => {
        const cfg = levelConfig[selected.level];
        return (
          <>
            <div onClick={() => setSelected(null)} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.25)', zIndex: 40, backdropFilter: 'blur(1px)' }} />
            <div className="slide-in-right" style={{ position: 'fixed', top: 0, right: 0, width: 500, height: '100vh', background: '#fff', zIndex: 50, boxShadow: '-12px 0 40px rgba(0,0,0,0.12)', overflowY: 'auto', display: 'flex', flexDirection: 'column' }}>
              {/* Header band */}
              <div style={{ background: cfg.bg, borderBottom: `1px solid ${cfg.border}`, padding: '18px 24px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div style={{ display: 'flex', gap: 10 }}>
                    <span style={{ color: cfg.dot, marginTop: 2 }}>{cfg.icon}</span>
                    <div>
                      <div style={{ fontSize: 16, fontWeight: 800, color: '#172033', marginBottom: 3 }}>{selected.title}</div>
                      <div style={{ fontSize: 12, color: '#667085' }}>{selected.employee_name} · {selected.department} · {selected.employee_id}</div>
                    </div>
                  </div>
                  <button onClick={() => setSelected(null)} style={{ background: 'rgba(0,0,0,0.06)', border: 'none', borderRadius: '50%', width: 28, height: 28, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#374151' }}><X size={14} /></button>
                </div>
              </div>

              <div style={{ padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: 20 }}>
                <p style={{ fontSize: 13, color: '#374151', lineHeight: 1.65, margin: 0 }}>{selected.description}</p>

                {selected.expected_label && selected.actual_label && (
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                    <div style={{ background: '#F0FDF4', border: '1px solid #BBF7D0', borderRadius: 10, padding: '14px 16px' }}>
                      <div style={{ fontSize: 10, fontWeight: 800, color: '#15803D', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 8 }}>Expected</div>
                      <div style={{ fontSize: 13, color: '#172033', lineHeight: 1.6 }}>{selected.expected_label}</div>
                      {selected.expected_value !== undefined && (
                        <div style={{ fontSize: 22, fontWeight: 900, color: '#16A34A', marginTop: 8, fontVariantNumeric: 'tabular-nums' }}>
                          {selected.expected_value > 100 ? fmt(selected.expected_value) : `${selected.expected_value}`}
                        </div>
                      )}
                    </div>
                    <div style={{ background: '#FEF2F2', border: '1px solid #FCA5A5', borderRadius: 10, padding: '14px 16px' }}>
                      <div style={{ fontSize: 10, fontWeight: 800, color: '#B91C1C', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 8 }}>Calculated</div>
                      <div style={{ fontSize: 13, color: '#172033', lineHeight: 1.6 }}>{selected.actual_label}</div>
                      {selected.actual_value !== undefined && (
                        <div style={{ fontSize: 22, fontWeight: 900, color: '#DC2626', marginTop: 8, fontVariantNumeric: 'tabular-nums' }}>
                          {selected.actual_value > 100 ? fmt(selected.actual_value) : `${selected.actual_value}`}
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {selected.difference && (
                  <div style={{ background: '#FFF7ED', border: '1px solid #FDE68A', borderRadius: 10, padding: '13px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <div style={{ fontSize: 11, fontWeight: 700, color: '#D97706', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Financial Impact</div>
                      <div style={{ fontSize: 12, color: '#92400E', marginTop: 2 }}>Difference between expected and calculated</div>
                    </div>
                    <div style={{ fontSize: 20, fontWeight: 900, color: '#D97706', fontVariantNumeric: 'tabular-nums' }}>
                      {selected.difference > 100 ? fmt(selected.difference) : `${selected.difference} hrs`}
                    </div>
                  </div>
                )}

                {/* Source records */}
                <div>
                  <div style={{ fontSize: 12, fontWeight: 700, color: '#667085', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 12 }}>Source Records</div>
                  {[
                    { label: 'Attendance Record', ok: true },
                    { label: 'Shift Record', ok: true },
                    { label: 'OT Record', ok: selected.category !== 'ot' },
                    { label: 'Payroll Rule', ok: selected.category !== 'missing' },
                    { label: 'Salary Structure', ok: selected.category !== 'missing' },
                  ].map(src => (
                    <div key={src.label} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '9px 0', borderBottom: '1px solid #F3F4F6', fontSize: 13, color: '#374151' }}>
                      {src.ok ? <CheckCircle size={15} color="#16A34A" /> : <AlertTriangle size={15} color="#F59E0B" />}
                      <span>{src.label}</span>
                      <span style={{ marginLeft: 'auto', fontSize: 12, color: src.ok ? '#16A34A' : '#F59E0B', fontWeight: 600 }}>{src.ok ? 'Verified ✓' : 'Issue Found'}</span>
                    </div>
                  ))}
                </div>

                {/* Comment */}
                <div>
                  <div style={{ fontSize: 12, fontWeight: 700, color: '#667085', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 8 }}>Comment</div>
                  <textarea value={comment} onChange={e => setComment(e.target.value)}
                    placeholder="Add a note about this anomaly…"
                    style={{ width: '100%', padding: '10px 12px', border: '1px solid #E5E7EB', borderRadius: 8, fontSize: 13, resize: 'none', height: 80, outline: 'none', fontFamily: 'Inter, sans-serif', color: '#172033', boxSizing: 'border-box' }} />
                </div>

                {/* Actions */}
                <div style={{ display: 'flex', gap: 8 }}>
                  <button onClick={() => ignore(selected.id)}
                    style={{ flex: 1, padding: '11px 0', border: '1px solid #E5E7EB', borderRadius: 9, background: '#fff', fontSize: 13, fontWeight: 500, cursor: 'pointer', color: '#374151' }}>
                    Ignore
                  </button>
                  <button style={{ flex: 1, padding: '11px 0', border: '1px solid #E5E7EB', borderRadius: 9, background: '#fff', fontSize: 13, fontWeight: 500, cursor: 'pointer', color: '#374151', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
                    <MessageSquare size={14} /> Comment
                  </button>
                  <button onClick={() => resolve(selected.id)}
                    style={{ flex: 1.4, padding: '11px 0', background: 'linear-gradient(135deg, #1976D2, #2196F3)', border: 'none', borderRadius: 9, color: '#fff', fontSize: 13, fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, boxShadow: '0 4px 12px rgba(33,150,243,0.3)' }}>
                    <RotateCcw size={13} /> Correct & Recalculate
                  </button>
                </div>
              </div>
            </div>
          </>
        );
      })()}
    </>
  );
}
