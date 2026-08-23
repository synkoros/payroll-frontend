import { FileText, BarChart2, Shield, TrendingUp, Download, ExternalLink } from 'lucide-react';

const reportCategories = [
  {
    title: 'Payroll Reports',
    icon: <FileText size={18} color="#2196F3" />,
    color: '#2196F3',
    bg: '#EFF6FF',
    reports: [
      { name: 'Salary Sheet', desc: 'Complete salary breakdown for all employees' },
      { name: 'Payroll Register', desc: 'Official payroll register for the period' },
      { name: 'Gross-to-Net Report', desc: 'Summary of gross, deductions, and net for each employee' },
      { name: 'Department Payroll', desc: 'Payroll cost aggregated by department' },
      { name: 'Employee Salary Report', desc: 'Individual salary history and current breakdown' },
    ],
  },
  {
    title: 'Payment Reports',
    icon: <BarChart2 size={18} color="#16A34A" />,
    color: '#16A34A',
    bg: '#F0FDF4',
    reports: [
      { name: 'Bank Payment Report', desc: 'All bank transfer records with status' },
      { name: 'Cash Payment Report', desc: 'Cash disbursements with receipt confirmations' },
      { name: 'Cheque Report', desc: 'Issued cheques with clearing status' },
      { name: 'Paid vs Unpaid', desc: 'Summary of disbursed vs outstanding salary' },
      { name: 'Payment Reconciliation', desc: 'Match payroll amounts against bank transactions' },
    ],
  },
  {
    title: 'Compliance Reports',
    icon: <Shield size={18} color="#7C3AED" />,
    color: '#7C3AED',
    bg: '#F5F3FF',
    reports: [
      { name: 'Tax Report (CIT)', desc: 'Employee-wise income tax deduction summary' },
      { name: 'SSF Report', desc: 'Social Security Fund contribution report' },
      { name: 'PF Report', desc: 'Provident Fund contributions by employee' },
      { name: 'CIT Annual Report', desc: 'Annual consolidated tax deduction statement' },
      { name: 'IRD Payroll Report', desc: 'IRD-compliant payroll filing report' },
    ],
  },
  {
    title: 'Analytics',
    icon: <TrendingUp size={18} color="#F59E0B" />,
    color: '#F59E0B',
    bg: '#FEF3C7',
    reports: [
      { name: 'Payroll Cost Analysis', desc: 'Month-over-month payroll cost trends' },
      { name: 'Overtime Cost', desc: 'OT cost by department and employee' },
      { name: 'Allowance Analysis', desc: 'Breakdown of all allowance components' },
      { name: 'Deduction Analysis', desc: 'Summary of all deduction categories' },
      { name: 'Department Cost', desc: 'Total cost of each department including benefits' },
    ],
  },
];

const recentReports = [
  { name: 'Salary Sheet - Shrawan 2083', date: '2083/04/16', size: '2.4 MB' },
  { name: 'Bank Payment Report - Shrawan 2083', date: '2083/04/16', size: '1.1 MB' },
  { name: 'SSF Report - Shrawan 2083', date: '2083/04/15', size: '0.8 MB' },
  { name: 'Department Payroll - Q1 2083/84', date: '2083/04/14', size: '3.2 MB' },
];

export default function Reports() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <div>
        <h1 style={{ fontSize: 22, fontWeight: 700, color: '#172033', margin: 0 }}>Reports</h1>
        <p style={{ fontSize: 13, color: '#667085', margin: '4px 0 0' }}>Payroll, compliance, and analytics reports for Shrawan 2083</p>
      </div>

      {/* Recent */}
      <div style={{ background: '#fff', border: '1px solid #E5E7EB', borderRadius: 12, padding: '20px 24px' }}>
        <div style={{ fontSize: 14, fontWeight: 600, color: '#172033', marginBottom: 14 }}>Recently Generated</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
          {recentReports.map((r, i) => (
            <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '11px 0', borderBottom: i < recentReports.length - 1 ? '1px solid #F3F4F6' : 'none' }}>
              <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                <FileText size={15} color="#9CA3AF" />
                <div>
                  <div style={{ fontSize: 13, fontWeight: 500, color: '#172033' }}>{r.name}</div>
                  <div style={{ fontSize: 11, color: '#9CA3AF' }}>{r.date} · {r.size}</div>
                </div>
              </div>
              <button style={{ display: 'flex', alignItems: 'center', gap: 5, padding: '6px 12px', border: '1px solid #E5E7EB', borderRadius: 6, background: '#fff', fontSize: 12, cursor: 'pointer', color: '#374151' }}>
                <Download size={13} /> Download
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Report Categories */}
      {reportCategories.map(cat => (
        <div key={cat.title} style={{ background: '#fff', border: '1px solid #E5E7EB', borderRadius: 12, padding: '20px 24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
            <div style={{ width: 36, height: 36, borderRadius: 9, background: cat.bg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{cat.icon}</div>
            <div style={{ fontSize: 15, fontWeight: 700, color: '#172033' }}>{cat.title}</div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
            {cat.reports.map(r => (
              <div key={r.name} style={{ border: '1px solid #F3F4F6', borderRadius: 10, padding: '14px 16px', display: 'flex', flexDirection: 'column', gap: 8, transition: 'border-color 0.15s, box-shadow 0.15s', cursor: 'pointer' }}
                onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.borderColor = cat.color + '60'; (e.currentTarget as HTMLDivElement).style.boxShadow = `0 2px 8px ${cat.color}15`; }}
                onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.borderColor = '#F3F4F6'; (e.currentTarget as HTMLDivElement).style.boxShadow = 'none'; }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: '#172033' }}>{r.name}</div>
                <div style={{ fontSize: 12, color: '#9CA3AF', lineHeight: 1.4 }}>{r.desc}</div>
                <div style={{ display: 'flex', gap: 6, marginTop: 'auto' }}>
                  <button style={{ flex: 1, padding: '6px 0', background: cat.bg, border: 'none', borderRadius: 6, fontSize: 12, fontWeight: 500, cursor: 'pointer', color: cat.color, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4 }}>
                    <ExternalLink size={11} /> View
                  </button>
                  <button style={{ flex: 1, padding: '6px 0', background: '#F9FAFB', border: 'none', borderRadius: 6, fontSize: 12, fontWeight: 500, cursor: 'pointer', color: '#374151', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4 }}>
                    <Download size={11} /> Export
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
