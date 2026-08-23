import { useState, useEffect } from 'react';
import { Search, Filter, Download, RefreshCw, ChevronUp, ChevronDown, CheckCircle2, Loader2 } from 'lucide-react';
import StatusBadge from '../components/StatusBadge';
import EmployeeDrawer from '../components/EmployeeDrawer';
import { SkeletonRow } from '../components/Skeleton';
import { employees } from '../data';
import type { Employee } from '../types';

const fmt = (n: number) => n.toLocaleString('en-IN');
const DEPT_OPTIONS = ['All', ...Array.from(new Set(employees.map(e => e.department)))];
const STATUS_OPTIONS = ['All', 'calculated', 'approved', 'paid', 'anomaly', 'pending'];

export default function SalaryCalculation() {
  const [selected, setSelected] = useState<Employee | null>(null);
  const [search, setSearch] = useState('');
  const [dept, setDept] = useState('All');
  const [status, setStatus] = useState('All');
  const [sortField, setSortField] = useState<keyof Employee>('name');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc');
  const [showModal, setShowModal] = useState(false);
  const [recalculating, setRecalculating] = useState(false);
  const [recalcDone, setRecalcDone] = useState(false);
  const [checkedRows, setCheckedRows] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(true);

  useEffect(() => { setTimeout(() => setLoading(false), 600); }, []);

  const filtered = employees
    .filter(e =>
      (dept === 'All' || e.department === dept) &&
      (status === 'All' || e.status === status) &&
      (e.name.toLowerCase().includes(search.toLowerCase()) || e.id.toLowerCase().includes(search.toLowerCase())))
    .sort((a, b) => {
      const av = a[sortField], bv = b[sortField];
      if (typeof av === 'string' && typeof bv === 'string')
        return sortDir === 'asc' ? av.localeCompare(bv) : bv.localeCompare(av);
      return sortDir === 'asc' ? (av as number) - (bv as number) : (bv as number) - (av as number);
    });

  const handleSort = (field: keyof Employee) => {
    if (sortField === field) setSortDir(d => d === 'asc' ? 'desc' : 'asc');
    else { setSortField(field); setSortDir('asc'); }
  };

  const toggleCheck = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setCheckedRows(prev => { const s = new Set(prev); s.has(id) ? s.delete(id) : s.add(id); return s; });
  };

  const handleRecalc = () => {
    setRecalculating(true);
    setTimeout(() => { setRecalculating(false); setRecalcDone(true); setShowModal(false); setTimeout(() => setRecalcDone(false), 3000); }, 2200);
  };

  const SortIcon = ({ field }: { field: keyof Employee }) => (
    <span style={{ marginLeft: 3, opacity: sortField === field ? 1 : 0.25 }}>
      {sortField === field && sortDir === 'asc' ? <ChevronUp size={10} /> : <ChevronDown size={10} />}
    </span>
  );

  const totals = filtered.reduce((a, e) => ({ gross: a.gross + e.gross, net: a.net + e.net, deductions: a.deductions + e.total_deductions }), { gross: 0, net: 0, deductions: 0 });

  return (
    <>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>

        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <h1 style={{ fontSize: 22, fontWeight: 800, color: '#172033', margin: 0, letterSpacing: '-0.3px' }}>Salary Calculation</h1>
            <p style={{ fontSize: 13, color: '#667085', margin: '4px 0 0' }}>Shrawan 2083 · {employees.length} employees calculated · 14 anomalies</p>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            {recalcDone && (
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '9px 14px', background: '#F0FDF4', borderRadius: 8, fontSize: 12, fontWeight: 600, color: '#16A34A', border: '1px solid #BBF7D0' }}>
                <CheckCircle2 size={14} /> Recalculated successfully
              </div>
            )}
            <button onClick={() => setShowModal(true)}
              style={{ background: '#fff', border: '1px solid #E5E7EB', borderRadius: 8, padding: '9px 14px', fontSize: 13, fontWeight: 500, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6, color: '#374151' }}>
              {recalculating ? <Loader2 size={14} style={{ animation: 'spin 1s linear infinite' }} /> : <RefreshCw size={14} />}
              {recalculating ? 'Recalculating…' : 'Recalculate'}
            </button>
            <button style={{ background: '#fff', border: '1px solid #E5E7EB', borderRadius: 8, padding: '9px 14px', fontSize: 13, fontWeight: 500, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6, color: '#374151' }}>
              <Download size={14} /> Export
            </button>
            <button style={{ background: '#2196F3', color: '#fff', border: 'none', borderRadius: 8, padding: '9px 18px', fontSize: 13, fontWeight: 700, cursor: 'pointer' }}>
              Submit for Approval
            </button>
          </div>
        </div>

        {/* Totals strip */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 8 }}>
          {[
            { label: 'Employees', value: String(employees.length), sub: 'In scope', color: '#172033' },
            { label: 'Calculated', value: String(employees.length), sub: '100%', color: '#16A34A' },
            { label: 'Anomalies', value: '14', sub: 'Need review', color: '#DC2626' },
            { label: 'Gross Total', value: `NPR ${fmt(totals.gross)}`, sub: 'Before deductions', color: '#2196F3' },
            { label: 'Net Total', value: `NPR ${fmt(totals.net)}`, sub: 'Take-home', color: '#16A34A' },
          ].map(item => (
            <div key={item.label} style={{ background: '#fff', border: '1px solid #E5E7EB', borderRadius: 10, padding: '12px 14px' }}>
              <div style={{ fontSize: 10, color: '#9CA3AF', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600 }}>{item.label}</div>
              <div style={{ fontSize: 16, fontWeight: 800, color: item.color, marginTop: 3, fontVariantNumeric: 'tabular-nums' }}>{item.value}</div>
              <div style={{ fontSize: 10, color: '#9CA3AF', marginTop: 1 }}>{item.sub}</div>
            </div>
          ))}
        </div>

        {/* Bulk action bar */}
        {checkedRows.size > 0 && (
          <div style={{ background: '#172033', borderRadius: 10, padding: '10px 16px', display: 'flex', alignItems: 'center', gap: 12, animation: 'slideInUp 0.15s ease' }}>
            <span style={{ fontSize: 13, color: '#fff', fontWeight: 500 }}>{checkedRows.size} selected</span>
            <div style={{ marginLeft: 'auto', display: 'flex', gap: 8 }}>
              {['Approve Selected', 'Export Selected', 'Clear'].map((label, i) => (
                <button key={label} onClick={i === 2 ? () => setCheckedRows(new Set()) : undefined}
                  style={{ padding: '6px 12px', borderRadius: 7, border: 'none', background: i === 0 ? '#2196F3' : 'rgba(255,255,255,0.12)', color: '#fff', fontSize: 12, fontWeight: 500, cursor: 'pointer' }}>
                  {label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Search / Filter bar */}
        <div style={{ display: 'flex', gap: 8 }}>
          <div style={{ flex: 1, position: 'relative' }}>
            <Search size={14} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: '#9CA3AF', pointerEvents: 'none' }} />
            <input value={search} onChange={e => setSearch(e.target.value)}
              placeholder="Search by name or employee ID…"
              style={{ width: '100%', padding: '9px 12px 9px 34px', border: '1px solid #E5E7EB', borderRadius: 8, fontSize: 13, outline: 'none', background: '#fff', color: '#172033', boxSizing: 'border-box' }}
              onFocus={e => (e.target as HTMLInputElement).style.borderColor = '#2196F3'}
              onBlur={e => (e.target as HTMLInputElement).style.borderColor = '#E5E7EB'} />
          </div>
          <select value={dept} onChange={e => setDept(e.target.value)}
            style={{ padding: '9px 10px', border: '1px solid #E5E7EB', borderRadius: 8, fontSize: 13, background: '#fff', color: '#374151', cursor: 'pointer', outline: 'none' }}>
            {DEPT_OPTIONS.map(d => <option key={d}>{d}</option>)}
          </select>
          <select value={status} onChange={e => setStatus(e.target.value)}
            style={{ padding: '9px 10px', border: '1px solid #E5E7EB', borderRadius: 8, fontSize: 13, background: '#fff', color: '#374151', cursor: 'pointer', outline: 'none', textTransform: 'capitalize' }}>
            {STATUS_OPTIONS.map(s => <option key={s} style={{ textTransform: 'capitalize' }}>{s}</option>)}
          </select>
          <button style={{ background: '#fff', border: '1px solid #E5E7EB', borderRadius: 8, padding: '9px 12px', display: 'flex', alignItems: 'center', gap: 5, fontSize: 13, color: '#374151', cursor: 'pointer' }}>
            <Filter size={14} /> Columns
          </button>
        </div>

        {/* Table */}
        <div style={{ background: '#fff', border: '1px solid #E5E7EB', borderRadius: 12, overflow: 'hidden' }}>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
              <thead style={{ position: 'sticky', top: 0, zIndex: 2 }}>
                <tr style={{ background: '#F9FAFB', borderBottom: '1px solid #E5E7EB' }}>
                  <th style={{ width: 44, padding: '10px 12px' }}>
                    <input type="checkbox" style={{ cursor: 'pointer' }}
                      onChange={e => setCheckedRows(e.target.checked ? new Set(filtered.map(f => f.id)) : new Set())}
                      checked={checkedRows.size === filtered.length && filtered.length > 0} />
                  </th>
                  {([
                    { l: 'Employee', f: 'name' as keyof Employee },
                    { l: 'Department', f: 'department' as keyof Employee },
                    { l: 'Basic', f: 'basic' as keyof Employee },
                    { l: 'Allowances', f: 'housing' as keyof Employee },
                    { l: 'OT', f: 'overtime' as keyof Employee },
                    { l: 'Gross', f: 'gross' as keyof Employee },
                    { l: 'Deductions', f: 'total_deductions' as keyof Employee },
                    { l: 'Net Salary', f: 'net' as keyof Employee },
                    { l: 'Status', f: 'status' as keyof Employee },
                  ]).map(col => (
                    <th key={col.l} onClick={() => handleSort(col.f)}
                      style={{ padding: '10px 12px', textAlign: 'left', fontSize: 11, fontWeight: 700, color: '#667085', textTransform: 'uppercase', letterSpacing: '0.04em', cursor: 'pointer', whiteSpace: 'nowrap', userSelect: 'none' }}>
                      {col.l}<SortIcon field={col.f} />
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {loading
                  ? Array(6).fill(0).map((_, i) => <tr key={i}><td colSpan={10}><SkeletonRow /></td></tr>)
                  : filtered.map((emp, i) => (
                  <tr key={emp.id} onClick={() => setSelected(emp)}
                    style={{ borderBottom: i < filtered.length - 1 ? '1px solid #F3F4F6' : 'none', cursor: 'pointer', transition: 'background 0.1s',
                      background: checkedRows.has(emp.id) ? '#EFF6FF' : 'transparent' }}
                    onMouseEnter={e => { if (!checkedRows.has(emp.id)) (e.currentTarget as HTMLTableRowElement).style.background = '#FAFAFA'; }}
                    onMouseLeave={e => { if (!checkedRows.has(emp.id)) (e.currentTarget as HTMLTableRowElement).style.background = 'transparent'; }}>
                    <td style={{ padding: '11px 12px' }} onClick={e => toggleCheck(emp.id, e)}>
                      <input type="checkbox" checked={checkedRows.has(emp.id)} readOnly style={{ cursor: 'pointer' }} />
                    </td>
                    <td style={{ padding: '11px 12px', whiteSpace: 'nowrap' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
                        <div style={{ width: 30, height: 30, borderRadius: '50%', background: `hsl(${emp.id.slice(-3)}, 60%, 88%)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 700, color: `hsl(${emp.id.slice(-3)}, 50%, 35%)`, flexShrink: 0 }}>
                          {emp.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div>
                          <div style={{ fontWeight: 600, color: '#172033', fontSize: 13 }}>{emp.name}</div>
                          <div style={{ fontSize: 11, color: '#9CA3AF' }}>{emp.id}</div>
                        </div>
                      </div>
                    </td>
                    <td style={{ padding: '11px 12px', color: '#667085', fontSize: 12 }}>{emp.department}</td>
                    <td style={{ padding: '11px 12px', fontVariantNumeric: 'tabular-nums', color: '#374151' }}>{fmt(emp.basic)}</td>
                    <td style={{ padding: '11px 12px', fontVariantNumeric: 'tabular-nums', color: '#374151' }}>{fmt(emp.housing + emp.transport + emp.other_allowance)}</td>
                    <td style={{ padding: '11px 12px', fontVariantNumeric: 'tabular-nums', color: emp.overtime > 0 ? '#2196F3' : '#D1D5DB', fontWeight: emp.overtime > 0 ? 500 : 400 }}>
                      {emp.overtime > 0 ? fmt(emp.overtime) : '—'}
                    </td>
                    <td style={{ padding: '11px 12px', fontVariantNumeric: 'tabular-nums', fontWeight: 700, color: '#172033' }}>{fmt(emp.gross)}</td>
                    <td style={{ padding: '11px 12px', fontVariantNumeric: 'tabular-nums', color: '#EF4444' }}>({fmt(emp.total_deductions)})</td>
                    <td style={{ padding: '11px 12px', fontVariantNumeric: 'tabular-nums', fontWeight: 800, color: '#16A34A', fontSize: 14 }}>{fmt(emp.net)}</td>
                    <td style={{ padding: '11px 12px' }}><StatusBadge status={emp.status} size="sm" /></td>
                  </tr>
                ))}
              </tbody>
              {/* Footer totals */}
              {!loading && (
                <tfoot>
                  <tr style={{ background: '#F9FAFB', borderTop: '2px solid #E5E7EB' }}>
                    <td colSpan={6} style={{ padding: '11px 12px', fontSize: 12, fontWeight: 600, color: '#667085' }}>
                      Showing {filtered.length} of {employees.length} employees
                    </td>
                    <td style={{ padding: '11px 12px', fontVariantNumeric: 'tabular-nums', fontWeight: 700, color: '#EF4444', fontSize: 13 }}>({fmt(totals.deductions)})</td>
                    <td style={{ padding: '11px 12px', fontVariantNumeric: 'tabular-nums', fontWeight: 800, color: '#16A34A', fontSize: 14 }}>{fmt(totals.net)}</td>
                    <td />
                  </tr>
                </tfoot>
              )}
            </table>
          </div>
          {!loading && (
            <div style={{ padding: '12px 16px', borderTop: '1px solid #F3F4F6', display: 'flex', justifyContent: 'flex-end', gap: 6 }}>
              {[1, 2, 3, '…', 41].map((p, i) => (
                <button key={i} style={{ width: 30, height: 30, borderRadius: 7, border: p === 1 ? 'none' : '1px solid #E5E7EB', background: p === 1 ? '#2196F3' : '#fff', color: p === 1 ? '#fff' : '#374151', fontSize: 12, cursor: 'pointer', fontWeight: p === 1 ? 700 : 400 }}>{p}</button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Recalculate modal */}
      {showModal && (
        <>
          <div onClick={() => setShowModal(false)} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.35)', zIndex: 50, backdropFilter: 'blur(2px)' }} />
          <div style={{ position: 'fixed', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', background: '#fff', borderRadius: 16, padding: 28, zIndex: 51, width: 420, boxShadow: '0 24px 60px rgba(0,0,0,0.18)', animation: 'slideInUp 0.2s ease' }}>
            <div style={{ width: 44, height: 44, borderRadius: 12, background: '#EFF6FF', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 14 }}>
              <RefreshCw size={20} color="#2196F3" />
            </div>
            <div style={{ fontSize: 17, fontWeight: 700, color: '#172033', marginBottom: 8 }}>Recalculate Payroll?</div>
            <p style={{ fontSize: 13, color: '#667085', lineHeight: 1.65, marginBottom: 20 }}>
              This will recalculate salaries for all <strong>{employees.length} employees</strong> using the latest attendance, overtime, and salary structure data. All previous calculations will be replaced.
            </p>
            <div style={{ display: 'flex', gap: 10 }}>
              <button onClick={() => setShowModal(false)} style={{ flex: 1, padding: '11px 0', border: '1px solid #E5E7EB', borderRadius: 9, background: '#fff', fontSize: 13, fontWeight: 500, cursor: 'pointer', color: '#374151' }}>Cancel</button>
              <button onClick={handleRecalc} style={{ flex: 1, padding: '11px 0', background: '#2196F3', border: 'none', borderRadius: 9, color: '#fff', fontSize: 13, fontWeight: 700, cursor: 'pointer' }}>Recalculate</button>
            </div>
          </div>
        </>
      )}

      <EmployeeDrawer employee={selected} onClose={() => setSelected(null)} />
    </>
  );
}
