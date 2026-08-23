import { useState } from 'react';
import { CheckCircle, AlertTriangle, XCircle, Check, Clock } from 'lucide-react';
import StatusBadge from '../components/StatusBadge';
import { employees } from '../data';
import { useStore } from '../store';

const fmt = (n: number) => `NPR ${n.toLocaleString('en-IN')}`;

const approvalTimeline = [
  { label: 'Payroll Created', by: 'Puja Karmacharya', role: 'HR Manager', date: '2083/04/14 09:00', done: true },
  { label: 'Attendance Locked', by: 'Rajan Shrestha', role: 'HR Admin', date: '2083/04/15 15:00', done: true },
  { label: 'Calculation Complete', by: 'System', role: 'Automated', date: '2083/04/15 16:30', done: true },
  { label: 'Reviewed by HR', by: 'Puja Karmacharya', role: 'HR Manager', date: '2083/04/15 18:45', done: true },
  { label: 'Approved by HR', by: 'Puja Karmacharya', role: 'HR Manager', date: '2083/04/15 20:20', done: true },
  { label: 'Approved by Finance', by: 'Anil Pradhan', role: 'Finance Manager', date: 'Pending', done: false, pending: true },
  { label: 'Payment Processing', date: 'Pending', done: false },
  { label: 'Completed', date: 'Pending', done: false },
];

export default function ReviewApproval() {
  const { approved, setApproved } = useStore();
  const [tab, setTab] = useState<'all' | 'attention'>('all');
  const [showModal, setShowModal] = useState(false);

  const list = tab === 'attention' ? employees.filter(e => e.status === 'anomaly') : employees;
  const readyCount = employees.filter(e => e.status !== 'anomaly').length;
  const issueCount = employees.filter(e => e.status === 'anomaly').length;

  return (
    <>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <h1 style={{ fontSize: 22, fontWeight: 700, color: '#172033', margin: 0 }}>Review & Approval</h1>
            <p style={{ fontSize: 13, color: '#667085', margin: '4px 0 0' }}>Shrawan 2083 · Payroll review before final approval</p>
          </div>
          {!approved ? (
            <button onClick={() => setShowModal(true)}
              style={{ background: '#2196F3', color: '#fff', border: 'none', borderRadius: 8, padding: '10px 18px', fontSize: 13, fontWeight: 600, cursor: 'pointer' }}>
              Approve Payroll
            </button>
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#16A34A', fontSize: 13, fontWeight: 600 }}>
              <CheckCircle size={16} /> Payroll Approved
            </div>
          )}
        </div>

        {/* Status Banner */}
        {issueCount > 0 && !approved && (
          <div style={{ background: '#FFF7ED', border: '1px solid #FDE68A', borderRadius: 10, padding: '12px 16px', display: 'flex', alignItems: 'center', gap: 10 }}>
            <AlertTriangle size={16} color="#F59E0B" />
            <span style={{ fontSize: 13, color: '#92400E' }}>
              <strong>{issueCount} employees</strong> have unresolved anomalies. Payroll can still be submitted but Finance may reject it.
            </span>
          </div>
        )}

        {/* Summary */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
          <div style={{ background: '#fff', border: '1px solid #E5E7EB', borderRadius: 10, padding: '16px' }}>
            <div style={{ fontSize: 11, color: '#667085', textTransform: 'uppercase', letterSpacing: '0.04em', fontWeight: 500 }}>Total Employees</div>
            <div style={{ fontSize: 28, fontWeight: 800, color: '#172033', marginTop: 4 }}>{employees.length}</div>
          </div>
          <div style={{ background: '#F0FDF4', border: '1px solid #BBF7D0', borderRadius: 10, padding: '16px' }}>
            <div style={{ fontSize: 11, color: '#15803D', textTransform: 'uppercase', letterSpacing: '0.04em', fontWeight: 500 }}>Ready for Approval</div>
            <div style={{ fontSize: 28, fontWeight: 800, color: '#16A34A', marginTop: 4 }}>{readyCount}</div>
          </div>
          <div style={{ background: '#FFF7ED', border: '1px solid #FDE68A', borderRadius: 10, padding: '16px' }}>
            <div style={{ fontSize: 11, color: '#92400E', textTransform: 'uppercase', letterSpacing: '0.04em', fontWeight: 500 }}>Needs Attention</div>
            <div style={{ fontSize: 28, fontWeight: 800, color: '#D97706', marginTop: 4 }}>{issueCount}</div>
          </div>
        </div>

        {/* Approval Timeline */}
        <div style={{ background: '#fff', border: '1px solid #E5E7EB', borderRadius: 12, padding: '20px 24px' }}>
          <div style={{ fontSize: 14, fontWeight: 600, color: '#172033', marginBottom: 20 }}>Approval Timeline</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
            {approvalTimeline.map((step, i) => (
              <div key={i} style={{ display: 'flex', gap: 16, position: 'relative' }}>
                {/* Line */}
                {i < approvalTimeline.length - 1 && (
                  <div style={{ position: 'absolute', left: 16, top: 32, width: 2, height: 'calc(100% - 8px)', background: step.done ? '#16A34A' : '#E5E7EB', zIndex: 0 }} />
                )}
                {/* Icon */}
                <div style={{ width: 32, height: 32, borderRadius: '50%', flexShrink: 0, zIndex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center',
                  background: step.done ? '#16A34A' : step.pending ? '#FEF3C7' : '#F3F4F6' }}>
                  {step.done ? <Check size={14} color="#fff" strokeWidth={2.5} />
                    : step.pending ? <Clock size={14} color="#D97706" />
                    : <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#9CA3AF' }} />}
                </div>
                {/* Content */}
                <div style={{ paddingBottom: 20, flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 600, color: step.done ? '#172033' : '#9CA3AF' }}>{step.label}</div>
                  {step.by && <div style={{ fontSize: 12, color: '#667085', marginTop: 2 }}>{step.by} · {step.role}</div>}
                  <div style={{ fontSize: 11, color: step.pending ? '#D97706' : '#9CA3AF', marginTop: 1 }}>{step.date}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Tabs & Table */}
        <div style={{ background: '#fff', border: '1px solid #E5E7EB', borderRadius: 12, overflow: 'hidden' }}>
          <div style={{ display: 'flex', gap: 0, borderBottom: '1px solid #E5E7EB', padding: '0 16px' }}>
            {([['all', 'All Employees', employees.length], ['attention', 'Needs Attention', issueCount]] as const).map(([id, label, cnt]) => (
              <button key={id} onClick={() => setTab(id)}
                style={{ padding: '13px 16px', border: 'none', background: 'none', cursor: 'pointer', fontSize: 13, fontWeight: tab === id ? 600 : 400, color: tab === id ? '#172033' : '#667085', borderBottom: `2px solid ${tab === id ? '#2196F3' : 'transparent'}`, marginBottom: -1 }}>
                {label} <span style={{ background: tab === id ? '#EFF6FF' : '#F3F4F6', color: tab === id ? '#2196F3' : '#9CA3AF', borderRadius: 100, padding: '1px 7px', fontSize: 11, fontWeight: 600, marginLeft: 4 }}>{cnt}</span>
              </button>
            ))}
          </div>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
            <thead>
              <tr style={{ background: '#F9FAFB', borderBottom: '1px solid #E5E7EB' }}>
                {['Employee', 'Department', 'Gross', 'Net Salary', 'Approval Status', 'Readiness'].map(h => (
                  <th key={h} style={{ padding: '10px 14px', textAlign: 'left', fontSize: 11, fontWeight: 600, color: '#667085', textTransform: 'uppercase', letterSpacing: '0.04em' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {list.map((emp, i) => (
                <tr key={emp.id} style={{ borderBottom: i < list.length - 1 ? '1px solid #F3F4F6' : 'none' }}>
                  <td style={{ padding: '11px 14px' }}>
                    <div style={{ fontWeight: 600, color: '#172033' }}>{emp.name}</div>
                    <div style={{ fontSize: 11, color: '#9CA3AF' }}>{emp.id}</div>
                  </td>
                  <td style={{ padding: '11px 14px', color: '#667085' }}>{emp.department}</td>
                  <td style={{ padding: '11px 14px', fontVariantNumeric: 'tabular-nums', color: '#374151' }}>{fmt(emp.gross)}</td>
                  <td style={{ padding: '11px 14px', fontVariantNumeric: 'tabular-nums', fontWeight: 600, color: '#172033' }}>{fmt(emp.net)}</td>
                  <td style={{ padding: '11px 14px' }}><StatusBadge status={emp.status === 'anomaly' ? 'anomaly' : 'approved'} size="sm" /></td>
                  <td style={{ padding: '11px 14px' }}>
                    {emp.status !== 'anomaly' ? (
                      <span style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 12, color: '#16A34A', fontWeight: 500 }}><CheckCircle size={13} />Ready</span>
                    ) : (
                      <span style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 12, color: '#F59E0B', fontWeight: 500 }}><AlertTriangle size={13} />Review Required</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Approval Modal */}
      {showModal && (
        <>
          <div onClick={() => setShowModal(false)} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.35)', zIndex: 50 }} />
          <div style={{ position: 'fixed', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', background: '#fff', borderRadius: 16, padding: 28, zIndex: 51, width: 440, boxShadow: '0 20px 60px rgba(0,0,0,0.2)' }}>
            <div style={{ fontSize: 18, fontWeight: 700, color: '#172033', marginBottom: 6 }}>Approve Payroll?</div>
            <div style={{ fontSize: 13, color: '#667085', marginBottom: 20 }}>Shrawan 2083 · Final approval</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 20 }}>
              {[
                { label: 'Total Employees', value: String(employees.length) },
                { label: 'Gross Payroll', value: 'NPR 20,85,000' },
                { label: 'Net Payroll', value: 'NPR 18,42,500' },
              ].map(r => (
                <div key={r.label} style={{ display: 'flex', justifyContent: 'space-between', padding: '9px 12px', background: '#F9FAFB', borderRadius: 8, fontSize: 13 }}>
                  <span style={{ color: '#667085' }}>{r.label}</span>
                  <span style={{ fontWeight: 600, color: '#172033' }}>{r.value}</span>
                </div>
              ))}
            </div>
            <div style={{ background: '#FFF7ED', border: '1px solid #FDE68A', borderRadius: 8, padding: '10px 14px', fontSize: 12, color: '#92400E', display: 'flex', gap: 8, alignItems: 'flex-start', marginBottom: 20 }}>
              <AlertTriangle size={14} style={{ marginTop: 1, flexShrink: 0 }} />
              <span><strong>4 employees</strong> still have unresolved critical anomalies. Approving will log this decision in the audit trail.</span>
            </div>
            <div style={{ display: 'flex', gap: 10 }}>
              <button onClick={() => setShowModal(false)} style={{ flex: 1, padding: '11px 0', border: '1px solid #E5E7EB', borderRadius: 8, background: '#fff', fontSize: 13, fontWeight: 500, cursor: 'pointer', color: '#374151' }}>Go Back</button>
              <button onClick={() => { setApproved(true); setShowModal(false); }} style={{ flex: 1, padding: '11px 0', background: '#2196F3', border: 'none', borderRadius: 8, color: '#fff', fontSize: 13, fontWeight: 600, cursor: 'pointer' }}>Approve Anyway</button>
            </div>
          </div>
        </>
      )}
    </>
  );
}
