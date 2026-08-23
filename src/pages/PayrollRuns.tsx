import { CheckCircle, Circle, Clock, ChevronRight } from 'lucide-react';
import StatusBadge from '../components/StatusBadge';
import { employees } from '../data';

const timeline = [
  { label: 'Payroll Created', date: 'Shrawan 14, 2083', by: 'Puja Karmacharya', done: true },
  { label: 'Attendance Locked', date: 'Shrawan 16, 2083', by: 'Rajan Shrestha', done: true },
  { label: 'Salary Calculated', date: 'Shrawan 17, 2083', by: 'System (Auto)', done: true },
  { label: 'Reviewed by HR', date: 'Shrawan 17, 2083', by: 'Puja Karmacharya', done: true },
  { label: 'Approved by HR', date: 'Shrawan 17, 2083', by: 'Puja Karmacharya', done: true },
  { label: 'Approved by Finance', date: 'Pending', by: 'Anil Pradhan', done: false, pending: true },
  { label: 'Payment Processed', date: 'Pending', by: '—', done: false },
  { label: 'Completed', date: 'Pending', by: '—', done: false },
];

const runs = [
  { period: 'Shrawan 2083', employees: 486, gross: 20850000, net: 18425000, status: 'approved', payment: '38%', created: 'Shrawan 14' },
  { period: 'Asar 2083', employees: 482, gross: 20200000, net: 17850000, status: 'paid', payment: '100%', created: 'Asar 15' },
  { period: 'Jestha 2083', employees: 478, gross: 19850000, net: 17510000, status: 'paid', payment: '100%', created: 'Jestha 15' },
  { period: 'Baisakh 2083', employees: 475, gross: 19500000, net: 17280000, status: 'paid', payment: '100%', created: 'Baisakh 15' },
];

const fmt = (n: number) => `NPR ${(n / 100000).toFixed(2)} L`;

export default function PayrollRuns() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 700, color: '#172033', margin: 0 }}>Payroll Runs</h1>
          <p style={{ fontSize: 13, color: '#667085', margin: '4px 0 0' }}>All payroll periods · FY 2083/84</p>
        </div>
        <button style={{ background: '#2196F3', color: '#fff', border: 'none', borderRadius: 8, padding: '10px 18px', fontSize: 13, fontWeight: 600, cursor: 'pointer' }}>
          + New Payroll Run
        </button>
      </div>

      {/* Current Run Detail */}
      <div style={{ background: '#fff', border: '1px solid #E5E7EB', borderRadius: 12, padding: '20px 24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
              <span style={{ fontSize: 18, fontWeight: 700, color: '#172033' }}>Shrawan 2083 Payroll</span>
              <StatusBadge status="approved" />
            </div>
            <div style={{ fontSize: 13, color: '#667085' }}>{employees.length} Employees · Gross NPR 20.85 L · Net NPR 18.42 L</div>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button style={{ padding: '8px 14px', border: '1px solid #E5E7EB', borderRadius: 7, background: '#fff', fontSize: 12, fontWeight: 500, cursor: 'pointer', color: '#374151' }}>Download Summary</button>
          </div>
        </div>

        {/* Timeline */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10, marginBottom: 20 }}>
          {[
            { label: 'Employees', value: String(employees.length), color: '#172033' },
            { label: 'Gross Total', value: 'NPR 20.85 L', color: '#2196F3' },
            { label: 'Net Total', value: 'NPR 18.42 L', color: '#16A34A' },
            { label: 'Payment Progress', value: '38%', color: '#F59E0B' },
          ].map(item => (
            <div key={item.label} style={{ background: '#F9FAFB', borderRadius: 8, padding: '12px 14px' }}>
              <div style={{ fontSize: 11, color: '#9CA3AF', fontWeight: 500 }}>{item.label}</div>
              <div style={{ fontSize: 18, fontWeight: 700, color: item.color, marginTop: 2 }}>{item.value}</div>
            </div>
          ))}
        </div>

        <div style={{ fontSize: 13, fontWeight: 600, color: '#172033', marginBottom: 14 }}>Payroll Timeline</div>
        <div style={{ position: 'relative' }}>
          <div style={{ position: 'absolute', left: 15, top: 16, bottom: 16, width: 2, background: '#F3F4F6' }} />
          {timeline.map((step, i) => (
            <div key={i} style={{ display: 'flex', gap: 14, paddingBottom: i < timeline.length - 1 ? 16 : 0, position: 'relative' }}>
              <div style={{ width: 30, height: 30, borderRadius: '50%', flexShrink: 0, zIndex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: step.done ? '#16A34A' : step.pending ? '#FEF3C7' : '#F3F4F6' }}>
                {step.done ? <CheckCircle size={14} color="#fff" /> : step.pending ? <Clock size={13} color="#D97706" /> : <Circle size={12} color="#9CA3AF" />}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ fontSize: 13, fontWeight: 500, color: step.done ? '#172033' : '#9CA3AF' }}>{step.label}</span>
                  <span style={{ fontSize: 12, color: '#9CA3AF' }}>{step.date}</span>
                </div>
                <div style={{ fontSize: 12, color: '#9CA3AF' }}>By: {step.by}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* All Runs Table */}
      <div style={{ background: '#fff', border: '1px solid #E5E7EB', borderRadius: 12, overflow: 'hidden' }}>
        <div style={{ padding: '16px 20px', borderBottom: '1px solid #E5E7EB', fontSize: 14, fontWeight: 600, color: '#172033' }}>
          All Payroll Runs
        </div>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
          <thead>
            <tr style={{ background: '#F9FAFB', borderBottom: '1px solid #E5E7EB' }}>
              {['Period', 'Employees', 'Gross Total', 'Net Total', 'Status', 'Payment', 'Created'].map(h => (
                <th key={h} style={{ padding: '10px 16px', textAlign: 'left', fontSize: 11, fontWeight: 600, color: '#667085', textTransform: 'uppercase', letterSpacing: '0.04em' }}>{h}</th>
              ))}
              <th style={{ padding: '10px 16px' }} />
            </tr>
          </thead>
          <tbody>
            {runs.map((run, i) => (
              <tr key={run.period} style={{ borderBottom: i < runs.length - 1 ? '1px solid #F3F4F6' : 'none', cursor: 'pointer', transition: 'background 0.1s' }}
                onMouseEnter={e => (e.currentTarget as HTMLTableRowElement).style.background = '#F9FAFB'}
                onMouseLeave={e => (e.currentTarget as HTMLTableRowElement).style.background = 'transparent'}>
                <td style={{ padding: '13px 16px', fontWeight: 600, color: '#172033' }}>{run.period}</td>
                <td style={{ padding: '13px 16px', color: '#667085' }}>{run.employees}</td>
                <td style={{ padding: '13px 16px', fontVariantNumeric: 'tabular-nums', color: '#374151' }}>{fmt(run.gross)}</td>
                <td style={{ padding: '13px 16px', fontVariantNumeric: 'tabular-nums', fontWeight: 600, color: '#16A34A' }}>{fmt(run.net)}</td>
                <td style={{ padding: '13px 16px' }}><StatusBadge status={run.status} size="sm" /></td>
                <td style={{ padding: '13px 16px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <div style={{ flex: 1, height: 4, background: '#E5E7EB', borderRadius: 2, maxWidth: 80 }}>
                      <div style={{ height: '100%', width: run.payment, background: run.payment === '100%' ? '#16A34A' : '#2196F3', borderRadius: 2, transition: 'width 0.3s' }} />
                    </div>
                    <span style={{ fontSize: 12, color: '#667085' }}>{run.payment}</span>
                  </div>
                </td>
                <td style={{ padding: '13px 16px', color: '#9CA3AF' }}>{run.created}</td>
                <td style={{ padding: '13px 16px' }}><ChevronRight size={15} color="#9CA3AF" /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
