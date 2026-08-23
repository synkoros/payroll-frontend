import { useState } from 'react';
import { Building2, Banknote, FileText, AlertCircle, Check, Clock, Upload, Download, RefreshCw, CheckCircle2, X } from 'lucide-react';
import StatusBadge from '../components/StatusBadge';
import { employees } from '../data';
import { useStore } from '../store';

const fmt = (n: number) => `NPR ${n.toLocaleString('en-IN')}`;
const fmtL = (n: number) => `NPR ${(n / 100000).toFixed(2)} L`;

const bankSteps = [
  { label: 'File Generated',    done: true },
  { label: 'Validated',         done: true },
  { label: 'Awaiting Posting',  done: false, current: true },
  { label: 'Bank Confirmation', done: false },
  { label: 'Completed',         done: false },
];

const reconData = [
  { name: 'Ram Sharma',       payroll: 41581, paid: 41581, diff: 0,      method: 'Bank',   status: 'matched' },
  { name: 'Sita KC',          payroll: 44050, paid: 0,     diff: -44050, method: 'Bank',   status: 'missing' },
  { name: 'Rajesh Poudel',    payroll: 57250, paid: 57250, diff: 0,      method: 'Bank',   status: 'matched' },
  { name: 'Sunita Maharjan',  payroll: 30450, paid: 30450, diff: 0,      method: 'Cash',   status: 'matched' },
  { name: 'Anita Gurung',     payroll: 50050, paid: 50050, diff: 0,      method: 'Bank',   status: 'matched' },
  { name: 'Mohan Basnet',     payroll: 39500, paid: 39500, diff: 0,      method: 'Bank',   status: 'matched' },
  { name: 'Priya Shrestha',   payroll: 72000, paid: 72000, diff: 0,      method: 'Cheque', status: 'matched' },
  { name: 'Bikash Adhikari',  payroll: 68250, paid: 0,     diff: -68250, method: 'Bank',   status: 'missing' },
];

export default function Payments() {
  const { bankPosted: posted, setBankPosted: setPosted, cashPaidIds, markCashPaid } = useStore();
  const cashPaid = new Set(cashPaidIds);
  const [tab, setTab] = useState<'all' | 'bank' | 'cash' | 'cheque' | 'unpaid' | 'reconciliation'>('all');
  const [postModal, setPostModal] = useState(false);
  const [cashConfirm, setCashConfirm] = useState<string | null>(null);

  const bankEmps   = employees.filter(e => e.payment_method === 'bank');
  const cashEmps   = employees.filter(e => e.payment_method === 'cash');
  const chequeEmps = employees.filter(e => e.payment_method === 'cheque');
  const unpaidEmps = employees.filter(e => e.payment_status === 'pending');

  const tabs = [
    { id: 'all',            label: 'All' },
    { id: 'bank',           label: 'Bank' },
    { id: 'cash',           label: 'Cash' },
    { id: 'cheque',         label: 'Cheque' },
    { id: 'unpaid',         label: 'Unpaid', badge: unpaidEmps.length },
    { id: 'reconciliation', label: 'Reconciliation' },
  ] as const;

  return (
    <>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        {/* Header */}
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 800, color: '#172033', margin: 0, letterSpacing: '-0.3px' }}>Payments</h1>
          <p style={{ fontSize: 13, color: '#667085', margin: '4px 0 0' }}>Shrawan 2083 · Disbursement & reconciliation center</p>
        </div>

        {/* Summary strip */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10 }}>
          {[
            { icon: <Building2 size={16} />, label: 'Total Net Payroll', value: 'NPR 18.42 L', count: `${employees.length} employees`, color: '#172033', iconBg: '#F3F4F6', border: '#E5E7EB' },
            { icon: <Check size={16} />, label: 'Paid', value: 'NPR 16.90 L', count: '462 employees', color: '#16A34A', iconBg: '#DCFCE7', border: '#BBF7D0' },
            { icon: <Clock size={16} />, label: 'Pending', value: 'NPR 1.52 L', count: '24 employees', color: '#D97706', iconBg: '#FEF3C7', border: '#FDE68A' },
            { icon: <AlertCircle size={16} />, label: 'Unpaid Issues', value: '24 employees', count: 'NPR 2.10 L', color: '#DC2626', iconBg: '#FEE2E2', border: '#FCA5A5' },
          ].map(item => (
            <div key={item.label} style={{ background: '#fff', border: `1px solid ${item.border}`, borderRadius: 12, padding: '14px 16px', display: 'flex', gap: 12, alignItems: 'flex-start' }}>
              <div style={{ width: 36, height: 36, borderRadius: 9, background: item.iconBg, display: 'flex', alignItems: 'center', justifyContent: 'center', color: item.color, flexShrink: 0 }}>{item.icon}</div>
              <div>
                <div style={{ fontSize: 11, color: '#9CA3AF', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.04em' }}>{item.label}</div>
                <div style={{ fontSize: 17, fontWeight: 800, color: item.color, marginTop: 2 }}>{item.value}</div>
                <div style={{ fontSize: 11, color: '#9CA3AF', marginTop: 1 }}>{item.count}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div style={{ background: '#fff', border: '1px solid #E5E7EB', borderRadius: 14, overflow: 'hidden' }}>
          <div style={{ display: 'flex', borderBottom: '1px solid #E5E7EB', padding: '0 12px', overflowX: 'auto' }}>
            {tabs.map(t => (
              <button key={t.id} onClick={() => setTab(t.id)}
                style={{ padding: '12px 16px', border: 'none', background: 'none', cursor: 'pointer', fontSize: 13, fontWeight: tab === t.id ? 700 : 400, color: tab === t.id ? '#172033' : '#667085', borderBottom: `2px solid ${tab === t.id ? '#2196F3' : 'transparent'}`, marginBottom: -1, whiteSpace: 'nowrap', display: 'flex', alignItems: 'center', gap: 6 }}>
                {t.label}
                {(t as any).badge && (t as any).badge > 0 && <span style={{ background: '#FEE2E2', color: '#DC2626', borderRadius: 100, padding: '1px 7px', fontSize: 11, fontWeight: 700 }}>{(t as any).badge}</span>}
              </button>
            ))}
          </div>

          {/* ── BANK ── */}
          {(tab === 'all' || tab === 'bank') && (
            <div style={{ padding: '20px 24px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
                <div>
                  <div style={{ fontSize: 15, fontWeight: 700, color: '#172033' }}>Bank Transfers · Nabil Bank</div>
                  <div style={{ fontSize: 12, color: '#9CA3AF', marginTop: 2 }}>{bankEmps.length} employees · NPR 15,42,500 total</div>
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button style={{ padding: '8px 12px', border: '1px solid #E5E7EB', borderRadius: 7, background: '#fff', fontSize: 12, fontWeight: 500, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 5, color: '#374151' }}><Download size={13} /> Bank File</button>
                  {posted
                    ? <div style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '8px 14px', background: '#F0FDF4', borderRadius: 7, fontSize: 12, fontWeight: 700, color: '#16A34A', border: '1px solid #BBF7D0' }}>
                        <CheckCircle2 size={14} /> Posted · NABIL-2083-1045
                      </div>
                    : <button onClick={() => setPostModal(true)}
                        style={{ padding: '8px 16px', background: '#2196F3', border: 'none', borderRadius: 7, color: '#fff', fontSize: 12, fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 5, boxShadow: '0 2px 8px rgba(33,150,243,0.3)' }}>
                        <Upload size={13} /> Post to Bank
                      </button>
                  }
                </div>
              </div>

              {/* Bank posting progress */}
              <div style={{ background: '#F9FAFB', border: '1px solid #E5E7EB', borderRadius: 10, padding: '14px 20px', marginBottom: 16, display: 'flex', alignItems: 'center', gap: 0 }}>
                {bankSteps.map((step, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', flex: 1 }}>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5, flex: 1 }}>
                      <div style={{ width: 26, height: 26, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                        background: step.done ? '#16A34A' : step.current && posted ? '#16A34A' : step.current ? '#2196F3' : '#E5E7EB' }}>
                        {(step.done || (step.current && posted)) ? <Check size={12} color="#fff" strokeWidth={3} /> : step.current ? <Clock size={11} color="#fff" /> : <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#9CA3AF' }} />}
                      </div>
                      <span style={{ fontSize: 10, fontWeight: 600, color: step.done || (step.current && posted) ? '#16A34A' : step.current ? '#2196F3' : '#9CA3AF', textAlign: 'center', whiteSpace: 'nowrap' }}>{step.label}</span>
                    </div>
                    {i < bankSteps.length - 1 && <div style={{ height: 2, width: 20, flexShrink: 0, marginBottom: 20, background: step.done ? '#16A34A' : '#E5E7EB', borderRadius: 2 }} />}
                  </div>
                ))}
              </div>

              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
                <thead>
                  <tr style={{ background: '#F9FAFB', borderBottom: '1px solid #E5E7EB' }}>
                    {['Employee', 'Bank', 'Account', 'Net Salary', 'Status'].map(h => (
                      <th key={h} style={{ padding: '9px 12px', textAlign: 'left', fontSize: 11, fontWeight: 700, color: '#667085', textTransform: 'uppercase', letterSpacing: '0.04em' }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {bankEmps.map((emp, i) => (
                    <tr key={emp.id} style={{ borderBottom: i < bankEmps.length - 1 ? '1px solid #F3F4F6' : 'none' }}>
                      <td style={{ padding: '10px 12px' }}>
                        <div style={{ fontWeight: 600, color: '#172033' }}>{emp.name}</div>
                        <div style={{ fontSize: 10, color: '#9CA3AF' }}>{emp.id}</div>
                      </td>
                      <td style={{ padding: '10px 12px', color: '#667085', fontSize: 12 }}>{emp.bank_name || '—'}</td>
                      <td style={{ padding: '10px 12px', fontFamily: 'JetBrains Mono, monospace', fontSize: 11, color: emp.bank_account ? '#374151' : '#DC2626' }}>
                        {emp.bank_account ? `••••${emp.bank_account.slice(-4)}` : '⚠ Missing'}
                      </td>
                      <td style={{ padding: '10px 12px', fontWeight: 700, color: '#172033', fontVariantNumeric: 'tabular-nums' }}>{fmt(emp.net)}</td>
                      <td style={{ padding: '10px 12px' }}><StatusBadge status={posted ? 'paid' : emp.payment_status} size="sm" /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* ── CASH ── */}
          {tab === 'cash' && (
            <div style={{ padding: '20px 24px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
                <div>
                  <div style={{ fontSize: 15, fontWeight: 700, color: '#172033' }}>Cash Payments</div>
                  <div style={{ fontSize: 12, color: '#9CA3AF', marginTop: 2 }}>{cashEmps.length} employees · NPR 1,20,000 total</div>
                </div>
                <div style={{ display: 'flex', gap: 10, fontSize: 12 }}>
                  <span style={{ color: '#16A34A', fontWeight: 600 }}>{cashPaid.size} Paid</span>
                  <span style={{ color: '#9CA3AF' }}>·</span>
                  <span style={{ color: '#F59E0B', fontWeight: 600 }}>{cashEmps.length - cashPaid.size} Pending</span>
                </div>
              </div>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
                <thead>
                  <tr style={{ background: '#F9FAFB', borderBottom: '1px solid #E5E7EB' }}>
                    {['Employee', 'Net Salary', 'Status', 'Received By', 'Date', 'Action'].map(h => (
                      <th key={h} style={{ padding: '9px 12px', textAlign: 'left', fontSize: 11, fontWeight: 700, color: '#667085', textTransform: 'uppercase', letterSpacing: '0.04em' }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {cashEmps.map((emp, i) => (
                    <tr key={emp.id} style={{ borderBottom: i < cashEmps.length - 1 ? '1px solid #F3F4F6' : 'none', background: cashPaid.has(emp.id) ? '#F0FDF4' : 'transparent' }}>
                      <td style={{ padding: '11px 12px' }}>
                        <div style={{ fontWeight: 600, color: '#172033' }}>{emp.name}</div>
                        <div style={{ fontSize: 10, color: '#9CA3AF' }}>{emp.id}</div>
                      </td>
                      <td style={{ padding: '11px 12px', fontWeight: 700, color: '#172033', fontVariantNumeric: 'tabular-nums' }}>{fmt(emp.net)}</td>
                      <td style={{ padding: '11px 12px' }}><StatusBadge status={cashPaid.has(emp.id) ? 'paid' : 'pending'} size="sm" /></td>
                      <td style={{ padding: '11px 12px', color: '#667085' }}>{cashPaid.has(emp.id) ? emp.name : '—'}</td>
                      <td style={{ padding: '11px 12px', color: '#9CA3AF', fontSize: 12 }}>{cashPaid.has(emp.id) ? '2083/04/05' : '—'}</td>
                      <td style={{ padding: '11px 12px' }}>
                        {!cashPaid.has(emp.id)
                          ? <button onClick={() => setCashConfirm(emp.id)} style={{ padding: '6px 12px', background: '#F0FDF4', border: '1px solid #BBF7D0', borderRadius: 7, fontSize: 12, fontWeight: 600, cursor: 'pointer', color: '#16A34A' }}>Mark Paid</button>
                          : <span style={{ fontSize: 12, color: '#16A34A', fontWeight: 600 }}>✓ Done</span>}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* ── CHEQUE ── */}
          {tab === 'cheque' && (
            <div style={{ padding: '20px 24px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
                <div>
                  <div style={{ fontSize: 15, fontWeight: 700, color: '#172033' }}>Cheque Payments</div>
                  <div style={{ fontSize: 12, color: '#9CA3AF', marginTop: 2 }}>{chequeEmps.length} employees · NPR 1,42,000 total</div>
                </div>
                <button style={{ padding: '8px 14px', border: '1px solid #E5E7EB', borderRadius: 7, background: '#fff', fontSize: 12, fontWeight: 500, cursor: 'pointer', color: '#374151', display: 'flex', alignItems: 'center', gap: 6 }}>
                  <FileText size={13} /> Generate Cheque List
                </button>
              </div>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
                <thead>
                  <tr style={{ background: '#F9FAFB', borderBottom: '1px solid #E5E7EB' }}>
                    {['Employee', 'Net Salary', 'Cheque No.', 'Cheque Date', 'Status', 'Actions'].map(h => (
                      <th key={h} style={{ padding: '9px 12px', textAlign: 'left', fontSize: 11, fontWeight: 700, color: '#667085', textTransform: 'uppercase', letterSpacing: '0.04em' }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {chequeEmps.map((emp, i) => (
                    <tr key={emp.id} style={{ borderBottom: i < chequeEmps.length - 1 ? '1px solid #F3F4F6' : 'none' }}>
                      <td style={{ padding: '11px 12px' }}>
                        <div style={{ fontWeight: 600, color: '#172033' }}>{emp.name}</div>
                        <div style={{ fontSize: 10, color: '#9CA3AF' }}>{emp.id}</div>
                      </td>
                      <td style={{ padding: '11px 12px', fontWeight: 700, color: '#172033', fontVariantNumeric: 'tabular-nums' }}>{fmt(emp.net)}</td>
                      <td style={{ padding: '11px 12px', fontFamily: 'JetBrains Mono, monospace', fontSize: 12, color: '#667085' }}>CHQ-2083-{String(i + 1).padStart(4, '0')}</td>
                      <td style={{ padding: '11px 12px', color: '#667085', fontSize: 12 }}>2083/04/05</td>
                      <td style={{ padding: '11px 12px' }}><StatusBadge status="pending" size="sm" /></td>
                      <td style={{ padding: '11px 12px' }}>
                        <div style={{ display: 'flex', gap: 6 }}>
                          {['Issue', 'Cleared', 'Cancel'].map(a => (
                            <button key={a} style={{ padding: '4px 9px', border: '1px solid #E5E7EB', borderRadius: 5, background: '#fff', fontSize: 11, cursor: 'pointer', color: '#374151' }}>{a}</button>
                          ))}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* ── UNPAID ── */}
          {tab === 'unpaid' && (
            <div style={{ padding: '20px 24px' }}>
              <div style={{ marginBottom: 16 }}>
                <div style={{ fontSize: 15, fontWeight: 700, color: '#172033' }}>Calculated but Unpaid</div>
                <div style={{ fontSize: 12, color: '#9CA3AF', marginTop: 2 }}>{unpaidEmps.length} employees · NPR 2,10,000 outstanding</div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 8, marginBottom: 20 }}>
                {[
                  { reason: 'Bank account missing',          count: 8, color: '#DC2626', bg: '#FEF2F2', border: '#FCA5A5' },
                  { reason: 'Payment method not assigned',   count: 6, color: '#D97706', bg: '#FFFBEB', border: '#FDE68A' },
                  { reason: 'Pending approval',              count: 5, color: '#2196F3', bg: '#EFF6FF', border: '#BFDBFE' },
                  { reason: 'Cash payment pending',          count: 3, color: '#7C3AED', bg: '#F5F3FF', border: '#DDD6FE' },
                ].map(item => (
                  <div key={item.reason} style={{ background: item.bg, border: `1px solid ${item.border}`, borderRadius: 9, padding: '12px 14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer' }}>
                    <span style={{ fontSize: 12, color: '#374151', fontWeight: 500 }}>{item.reason}</span>
                    <span style={{ fontSize: 18, fontWeight: 900, color: item.color }}>{item.count}</span>
                  </div>
                ))}
              </div>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
                <thead>
                  <tr style={{ background: '#F9FAFB', borderBottom: '1px solid #E5E7EB' }}>
                    {['Employee', 'Net Salary', 'Reason', 'Actions'].map(h => (
                      <th key={h} style={{ padding: '9px 12px', textAlign: 'left', fontSize: 11, fontWeight: 700, color: '#667085', textTransform: 'uppercase', letterSpacing: '0.04em' }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {unpaidEmps.map((emp, i) => (
                    <tr key={emp.id} style={{ borderBottom: i < unpaidEmps.length - 1 ? '1px solid #F3F4F6' : 'none' }}>
                      <td style={{ padding: '11px 12px' }}>
                        <div style={{ fontWeight: 600, color: '#172033' }}>{emp.name}</div>
                        <div style={{ fontSize: 10, color: '#9CA3AF' }}>{emp.id}</div>
                      </td>
                      <td style={{ padding: '11px 12px', fontWeight: 700, color: '#172033', fontVariantNumeric: 'tabular-nums' }}>{fmt(emp.net)}</td>
                      <td style={{ padding: '11px 12px' }}>
                        {!emp.bank_account && emp.payment_method === 'bank'
                          ? <span style={{ fontSize: 12, color: '#DC2626', fontWeight: 500 }}>⚠ Bank account missing</span>
                          : <span style={{ fontSize: 12, color: '#D97706', fontWeight: 500 }}>⏳ Awaiting approval</span>}
                      </td>
                      <td style={{ padding: '11px 12px' }}>
                        <div style={{ display: 'flex', gap: 6 }}>
                          <button style={{ padding: '5px 10px', border: '1px solid #E5E7EB', borderRadius: 6, background: '#fff', fontSize: 11, cursor: 'pointer', color: '#374151', fontWeight: 500 }}>Update</button>
                          <button style={{ padding: '5px 10px', border: '1px solid #E5E7EB', borderRadius: 6, background: '#fff', fontSize: 11, cursor: 'pointer', color: '#374151', fontWeight: 500 }}>Mark Cash</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* ── RECONCILIATION ── */}
          {tab === 'reconciliation' && (
            <div style={{ padding: '20px 24px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
                <div>
                  <div style={{ fontSize: 15, fontWeight: 700, color: '#172033' }}>Payment Reconciliation</div>
                  <div style={{ fontSize: 12, color: '#9CA3AF', marginTop: 2 }}>Matching payroll amounts against confirmed payments</div>
                </div>
                <button style={{ padding: '8px 14px', border: '1px solid #E5E7EB', borderRadius: 7, background: '#fff', fontSize: 12, fontWeight: 500, cursor: 'pointer', color: '#374151', display: 'flex', alignItems: 'center', gap: 6 }}>
                  <RefreshCw size={13} /> Refresh
                </button>
              </div>

              {/* Recon summary */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10, marginBottom: 20 }}>
                {[
                  { label: 'Payroll Amount', value: 'NPR 18.42 L', color: '#172033', bg: '#F9FAFB', border: '#E5E7EB' },
                  { label: 'Confirmed Paid', value: 'NPR 16.90 L', color: '#16A34A', bg: '#F0FDF4', border: '#BBF7D0' },
                  { label: 'Pending',        value: 'NPR 1.52 L',  color: '#D97706', bg: '#FFFBEB', border: '#FDE68A' },
                  { label: 'Unmatched',      value: 'NPR 0',       color: '#16A34A', bg: '#F0FDF4', border: '#BBF7D0' },
                ].map(item => (
                  <div key={item.label} style={{ background: item.bg, border: `1px solid ${item.border}`, borderRadius: 10, padding: '12px 14px' }}>
                    <div style={{ fontSize: 10, color: '#9CA3AF', textTransform: 'uppercase', letterSpacing: '0.04em', fontWeight: 600 }}>{item.label}</div>
                    <div style={{ fontSize: 18, fontWeight: 800, color: item.color, marginTop: 4 }}>{item.value}</div>
                  </div>
                ))}
              </div>

              {/* Status banner */}
              <div style={{ background: '#F0FDF4', border: '1px solid #BBF7D0', borderRadius: 10, padding: '12px 16px', display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
                <CheckCircle2 size={16} color="#16A34A" />
                <div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: '#15803D' }}>Reconciliation in progress</div>
                  <div style={{ fontSize: 12, color: '#16A34A', marginTop: 1 }}>6 of 8 shown employees fully matched · 2 require attention</div>
                </div>
              </div>

              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
                <thead>
                  <tr style={{ background: '#F9FAFB', borderBottom: '1px solid #E5E7EB' }}>
                    {['Employee', 'Payroll Amount', 'Payment Amount', 'Difference', 'Method', 'Status'].map(h => (
                      <th key={h} style={{ padding: '9px 12px', textAlign: 'left', fontSize: 11, fontWeight: 700, color: '#667085', textTransform: 'uppercase', letterSpacing: '0.04em' }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {reconData.map((row, i) => (
                    <tr key={i} style={{ borderBottom: i < reconData.length - 1 ? '1px solid #F3F4F6' : 'none', background: row.status === 'missing' ? '#FEF2F2' : 'transparent' }}>
                      <td style={{ padding: '11px 12px', fontWeight: 600, color: '#172033' }}>{row.name}</td>
                      <td style={{ padding: '11px 12px', fontVariantNumeric: 'tabular-nums', color: '#374151' }}>{fmt(row.payroll)}</td>
                      <td style={{ padding: '11px 12px', fontVariantNumeric: 'tabular-nums', color: row.paid === 0 ? '#9CA3AF' : '#374151' }}>
                        {row.paid === 0 ? '—' : fmt(row.paid)}
                      </td>
                      <td style={{ padding: '11px 12px', fontVariantNumeric: 'tabular-nums', fontWeight: 700, color: row.diff === 0 ? '#16A34A' : '#DC2626' }}>
                        {row.diff === 0 ? '✓ 0' : fmt(Math.abs(row.diff))}
                      </td>
                      <td style={{ padding: '11px 12px', color: '#667085' }}>{row.method}</td>
                      <td style={{ padding: '11px 12px' }}>
                        {row.status === 'matched'
                          ? <span style={{ fontSize: 12, color: '#16A34A', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 4 }}><CheckCircle2 size={13} /> Matched</span>
                          : <span style={{ fontSize: 12, color: '#DC2626', fontWeight: 600 }}>⚠ Missing payment</span>}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Post Modal */}
      {postModal && (
        <>
          <div onClick={() => setPostModal(false)} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.35)', zIndex: 50, backdropFilter: 'blur(2px)' }} />
          <div style={{ position: 'fixed', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', background: '#fff', borderRadius: 16, padding: 28, zIndex: 51, width: 440, boxShadow: '0 24px 60px rgba(0,0,0,0.2)', animation: 'slideInUp 0.2s ease' }}>
            <div style={{ width: 44, height: 44, borderRadius: 12, background: '#EFF6FF', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 14 }}>
              <Building2 size={20} color="#2196F3" />
            </div>
            <div style={{ fontSize: 17, fontWeight: 700, color: '#172033', marginBottom: 6 }}>Post Bank Payment</div>
            <p style={{ fontSize: 13, color: '#667085', marginBottom: 20 }}>Submit the payment file to Nabil Bank for processing.</p>
            {[['Bank', 'Nabil Bank'], ['Employees', `${bankEmps.length}`], ['Total Amount', 'NPR 15,42,500'], ['Payment Date', '2083/04/01'], ['Validation', '✓ All accounts verified']].map(([k, v]) => (
              <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 12px', background: '#F9FAFB', borderRadius: 7, marginBottom: 6, fontSize: 13 }}>
                <span style={{ color: '#667085' }}>{k}</span>
                <span style={{ fontWeight: 600, color: '#172033' }}>{v}</span>
              </div>
            ))}
            <div style={{ display: 'flex', gap: 10, marginTop: 20 }}>
              <button onClick={() => setPostModal(false)} style={{ flex: 1, padding: '11px 0', border: '1px solid #E5E7EB', borderRadius: 9, background: '#fff', fontSize: 13, fontWeight: 500, cursor: 'pointer' }}>Cancel</button>
              <button onClick={() => { setPosted(true); setPostModal(false); }}
                style={{ flex: 1, padding: '11px 0', background: 'linear-gradient(135deg, #1976D2, #2196F3)', border: 'none', borderRadius: 9, color: '#fff', fontSize: 13, fontWeight: 700, cursor: 'pointer', boxShadow: '0 4px 12px rgba(33,150,243,0.35)' }}>
                Post Payment
              </button>
            </div>
          </div>
        </>
      )}

      {/* Cash Confirm */}
      {cashConfirm && (
        <>
          <div onClick={() => setCashConfirm(null)} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.3)', zIndex: 50 }} />
          <div style={{ position: 'fixed', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', background: '#fff', borderRadius: 14, padding: 24, zIndex: 51, width: 360, boxShadow: '0 16px 48px rgba(0,0,0,0.15)', animation: 'slideInUp 0.2s ease' }}>
            <div style={{ fontSize: 15, fontWeight: 700, color: '#172033', marginBottom: 8 }}>Confirm Cash Payment</div>
            <p style={{ fontSize: 13, color: '#667085', marginBottom: 18 }}>Mark this salary as physically handed over to the employee? This action will be logged in the audit trail.</p>
            <div style={{ display: 'flex', gap: 10 }}>
              <button onClick={() => setCashConfirm(null)} style={{ flex: 1, padding: '10px 0', border: '1px solid #E5E7EB', borderRadius: 8, background: '#fff', fontSize: 13, cursor: 'pointer' }}>Cancel</button>
              <button onClick={() => { markCashPaid(cashConfirm!); setCashConfirm(null); }}
                style={{ flex: 1, padding: '10px 0', background: '#16A34A', border: 'none', borderRadius: 8, color: '#fff', fontSize: 13, fontWeight: 700, cursor: 'pointer' }}>
                Confirm Paid
              </button>
            </div>
          </div>
        </>
      )}
    </>
  );
}
