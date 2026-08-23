import { X, ExternalLink, ChevronDown, ChevronUp, Calendar } from 'lucide-react';
import { useState } from 'react';
import type { Employee } from '../types';
import StatusBadge from './StatusBadge';

const fmt = (n: number) => `NPR ${n.toLocaleString('en-IN')}`;

interface Props {
  employee: Employee | null;
  onClose: () => void;
}

export default function EmployeeDrawer({ employee, onClose }: Props) {
  const [showCalc, setShowCalc] = useState(false);
  if (!employee) return null;

  return (
    <>
      <div onClick={onClose} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.2)', zIndex: 40, backdropFilter: 'blur(1px)' }} />
      <div style={{
        position: 'fixed', top: 0, right: 0, width: 440, height: '100vh',
        background: '#fff', zIndex: 50, boxShadow: '-8px 0 32px rgba(0,0,0,0.12)',
        display: 'flex', flexDirection: 'column', overflowY: 'auto',
      }}>
        {/* Header */}
        <div style={{ padding: '20px 24px 16px', borderBottom: '1px solid #E5E7EB', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <div style={{ fontSize: 16, fontWeight: 700, color: '#172033' }}>{employee.name}</div>
            <div style={{ fontSize: 12, color: '#667085', marginTop: 2 }}>{employee.id} · {employee.department} · {employee.position}</div>
            <div style={{ marginTop: 8 }}><StatusBadge status={employee.status} /></div>
          </div>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4, color: '#6B7280' }}>
            <X size={18} />
          </button>
        </div>

        <div style={{ padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: 20 }}>
          {/* Earnings */}
          <div>
            <div style={{ fontSize: 12, fontWeight: 600, color: '#667085', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 10 }}>Earnings</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              {[
                { label: 'Basic Salary', value: employee.basic },
                { label: 'Housing Allowance', value: employee.housing },
                { label: 'Transport Allowance', value: employee.transport },
                employee.other_allowance > 0 && { label: 'Other Allowances', value: employee.other_allowance },
                employee.overtime > 0 && { label: `Overtime (${employee.overtime_hours} hrs)`, value: employee.overtime },
              ].filter(Boolean).map((item: any) => (
                <div key={item.label} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 12px', background: '#F9FAFB', borderRadius: 6 }}>
                  <span style={{ fontSize: 13, color: '#374151' }}>{item.label}</span>
                  <span style={{ fontSize: 13, fontWeight: 500, color: '#172033', fontVariantNumeric: 'tabular-nums' }}>{fmt(item.value)}</span>
                </div>
              ))}
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 12px', background: '#EFF6FF', borderRadius: 6, marginTop: 4 }}>
                <span style={{ fontSize: 13, fontWeight: 600, color: '#1D4ED8' }}>Gross Salary</span>
                <span style={{ fontSize: 14, fontWeight: 700, color: '#1D4ED8', fontVariantNumeric: 'tabular-nums' }}>{fmt(employee.gross)}</span>
              </div>
            </div>
          </div>

          {/* Deductions */}
          <div>
            <div style={{ fontSize: 12, fontWeight: 600, color: '#667085', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 10 }}>Deductions</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              {[
                { label: 'SSF (Employee 11%)', value: employee.ssf },
                { label: 'Income Tax (CIT)', value: employee.tax },
                employee.other_deduction > 0 && { label: 'Other Deductions', value: employee.other_deduction },
              ].filter(Boolean).map((item: any) => (
                <div key={item.label} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 12px', background: '#F9FAFB', borderRadius: 6 }}>
                  <span style={{ fontSize: 13, color: '#374151' }}>{item.label}</span>
                  <span style={{ fontSize: 13, fontWeight: 500, color: '#DC2626', fontVariantNumeric: 'tabular-nums' }}>− {fmt(item.value)}</span>
                </div>
              ))}
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 12px', background: '#FEF2F2', borderRadius: 6, marginTop: 4 }}>
                <span style={{ fontSize: 13, fontWeight: 600, color: '#B91C1C' }}>Total Deductions</span>
                <span style={{ fontSize: 13, fontWeight: 700, color: '#B91C1C', fontVariantNumeric: 'tabular-nums' }}>− {fmt(employee.total_deductions)}</span>
              </div>
            </div>
          </div>

          {/* Net Salary */}
          <div style={{ background: '#F0FDF4', border: '1px solid #BBF7D0', borderRadius: 10, padding: '16px 20px', textAlign: 'center' }}>
            <div style={{ fontSize: 12, color: '#15803D', fontWeight: 500, marginBottom: 4 }}>Net Salary</div>
            <div style={{ fontSize: 28, fontWeight: 800, color: '#15803D', fontVariantNumeric: 'tabular-nums' }}>{fmt(employee.net)}</div>
          </div>

          {/* Calculation Explainer */}
          <div style={{ border: '1px solid #E5E7EB', borderRadius: 10, overflow: 'hidden' }}>
            <button
              onClick={() => setShowCalc(!showCalc)}
              style={{ width: '100%', background: 'none', border: 'none', padding: '12px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer', textAlign: 'left' }}
            >
              <span style={{ fontSize: 13, fontWeight: 600, color: '#172033' }}>Why was this calculated?</span>
              {showCalc ? <ChevronUp size={16} color="#667085" /> : <ChevronDown size={16} color="#667085" />}
            </button>
            {showCalc && (
              <div style={{ padding: '0 16px 16px', background: '#F9FAFB' }}>
                <div style={{ fontSize: 12, color: '#374151', fontFamily: 'JetBrains Mono, monospace', lineHeight: 1.7, background: '#fff', padding: '12px', borderRadius: 6, border: '1px solid #E5E7EB' }}>
                  <div style={{ color: '#667085' }}># Gross Calculation</div>
                  <div>Basic Salary:     NPR {employee.basic.toLocaleString()}</div>
                  <div>+ Housing:         NPR {employee.housing.toLocaleString()}</div>
                  <div>+ Transport:       NPR {employee.transport.toLocaleString()}</div>
                  {employee.overtime > 0 && <>
                    <div>+ OT ({employee.overtime_hours}h × NPR {Math.round(employee.basic / 26 / 8).toLocaleString()}/hr):</div>
                    <div>                   NPR {employee.overtime.toLocaleString()}</div>
                  </>}
                  <div style={{ borderTop: '1px solid #E5E7EB', marginTop: 4, paddingTop: 4 }}>= Gross: NPR {employee.gross.toLocaleString()}</div>
                  <div style={{ marginTop: 8, color: '#667085' }}># Deductions</div>
                  <div>SSF (11% of Basic): NPR {employee.ssf.toLocaleString()}</div>
                  <div>CIT Tax:             NPR {employee.tax.toLocaleString()}</div>
                  <div style={{ borderTop: '1px solid #E5E7EB', marginTop: 4, paddingTop: 4 }}>= Net: NPR {employee.net.toLocaleString()}</div>
                </div>
              </div>
            )}
          </div>

          {/* Attendance */}
          <div>
            <div style={{ fontSize: 12, fontWeight: 600, color: '#667085', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 10 }}>Attendance Used for Payroll</div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
              {[
                { label: 'Days Present', value: `${employee.attendance.present} days`, color: '#16A34A' },
                { label: 'Days Absent', value: `${employee.attendance.absent} days`, color: '#DC2626' },
                { label: 'Leave Taken', value: `${employee.attendance.leave} days`, color: '#7C3AED' },
                { label: 'Late Instances', value: `${employee.attendance.late}`, color: '#F59E0B' },
                { label: 'OT Hours', value: `${employee.attendance.ot_hours} hrs`, color: '#2196F3' },
              ].map(item => (
                <div key={item.label} style={{ padding: '10px 12px', background: '#F9FAFB', borderRadius: 8, borderLeft: `3px solid ${item.color}` }}>
                  <div style={{ fontSize: 11, color: '#667085', marginBottom: 2 }}>{item.label}</div>
                  <div style={{ fontSize: 14, fontWeight: 600, color: '#172033' }}>{item.value}</div>
                </div>
              ))}
            </div>
            <button style={{ marginTop: 10, display: 'flex', alignItems: 'center', gap: 4, background: 'none', border: 'none', cursor: 'pointer', color: '#2196F3', fontSize: 12, fontWeight: 500, padding: 0 }}>
              <Calendar size={13} /> View Attendance Records <ExternalLink size={12} />
            </button>
          </div>

          {/* Payment */}
          <div style={{ background: '#F9FAFB', borderRadius: 10, padding: '14px 16px' }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: '#667085', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 10 }}>Payment Info</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13 }}>
                <span style={{ color: '#667085' }}>Method</span>
                <span style={{ fontWeight: 500, color: '#172033', textTransform: 'capitalize' }}>{employee.payment_method}</span>
              </div>
              {employee.bank_name && (
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13 }}>
                  <span style={{ color: '#667085' }}>Bank</span>
                  <span style={{ fontWeight: 500, color: '#172033' }}>{employee.bank_name}</span>
                </div>
              )}
              {employee.bank_account && (
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13 }}>
                  <span style={{ color: '#667085' }}>Account</span>
                  <span style={{ fontWeight: 500, color: '#172033', fontFamily: 'monospace' }}>••••{employee.bank_account.slice(-4)}</span>
                </div>
              )}
              {!employee.bank_account && employee.payment_method === 'bank' && (
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '8px 10px', background: '#FEF3C7', borderRadius: 6 }}>
                  <span style={{ fontSize: 12, color: '#92400E' }}>⚠ Bank account not configured</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
