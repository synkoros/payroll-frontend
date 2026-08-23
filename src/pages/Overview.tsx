import { useState, useEffect } from 'react';
import {
  AreaChart, Area, BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend
} from 'recharts';
import {
  AlertTriangle, CheckCircle, Clock, TrendingUp, TrendingDown,
  Users, CreditCard, ChevronRight, ArrowUpRight, ArrowDownRight,
  Play, Zap, Shield
} from 'lucide-react';
import { payrollTrend, departmentPayroll, overtimeTrend, employees } from '../data';
import type { Page } from '../types';

const fmt  = (n: number) => `NPR ${n.toLocaleString('en-IN')}`;
const fmtL = (n: number) => `${(n / 100000).toFixed(2)} L`;

const paymentMix = [
  { name: 'Bank',   value: 15800000, color: '#2196F3' },
  { name: 'Cash',   value: 1200000,  color: '#16A34A' },
  { name: 'Cheque', value: 1425000,  color: '#7C3AED' },
  { name: 'Unpaid', value: 2100000,  color: '#F59E0B' },
];

const healthItems = [
  { label: 'Attendance synchronized',    ok: true },
  { label: 'Leave records processed',    ok: true },
  { label: 'Overtime calculated',        ok: true },
  { label: 'Salary structures verified', ok: true },
  { label: '14 anomalies detected',      ok: false },
  { label: 'Income tax (CIT) applied',   ok: true },
  { label: 'SSF/PF calculations done',   ok: true },
];

const N = employees.length;
const ATTENTION = employees.filter(e => e.status === 'anomaly').length;

const lifecycle = [
  { id: 'attendance',  label: 'Attendance',  status: 'done',    detail: `${N} / ${N}` },
  { id: 'calculation', label: 'Calculation', status: 'done',    detail: `${N} / ${N}` },
  { id: 'review',      label: 'Review',      status: 'warning', detail: '14 Issues' },
  { id: 'approval',    label: 'Approval',    status: 'active',  detail: '72%' },
  { id: 'payment',     label: 'Payment',     status: 'active',  detail: '38%' },
  { id: 'reconcile',   label: 'Reconcile',   status: 'pending', detail: 'Pending' },
];

interface Props { onNavigate: (p: Page) => void; }

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background: '#172033', border: 'none', borderRadius: 10, padding: '10px 14px', color: '#fff', fontSize: 12 }}>
      <div style={{ color: 'rgba(255,255,255,0.6)', marginBottom: 6 }}>{label}</div>
      {payload.map((p: any) => (
        <div key={p.name} style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 3 }}>
          <span style={{ width: 8, height: 8, borderRadius: '50%', background: p.color, display: 'inline-block' }} />
          <span style={{ color: 'rgba(255,255,255,0.7)' }}>{p.name}</span>
          <span style={{ fontWeight: 600, marginLeft: 'auto' }}>NPR {Number(p.value).toLocaleString()}</span>
        </div>
      ))}
    </div>
  );
};

export default function Overview({ onNavigate }: Props) {
  const [mounted, setMounted] = useState(false);
  const [timeRange, setTimeRange] = useState<'month' | 'quarter' | 'year'>('month');

  useEffect(() => { setTimeout(() => setMounted(true), 80); }, []);

  const kpis = [
    { label: 'Total Payroll',     value: 'NPR 18.42 L', raw: 18425000, sub: '+3.2% vs last month',  delta: 'up',   page: 'salary-calculation' as Page, accent: '#2196F3' },
    { label: 'Employees',         value: String(N),      raw: N,        sub: 'All departments',       delta: null,   page: 'salary-calculation' as Page, accent: '#172033' },
    { label: 'Calculated',        value: `${N} / ${N}`,  raw: 100,      sub: '100% complete',         delta: 'up',   page: 'salary-calculation' as Page, accent: '#16A34A' },
    { label: 'Approved',          value: `${N - ATTENTION} / ${N}`, raw: 97, sub: `${ATTENTION} pending review`, delta: null, page: 'review-approval' as Page, accent: '#F59E0B' },
    { label: 'Paid',              value: 'NPR 16.90 L',  raw: 16900000, sub: '462 employees',         delta: 'up',   page: 'payments' as Page, accent: '#16A34A' },
    { label: 'Pending Payment',   value: 'NPR 1.52 L',   raw: 1525000,  sub: '24 employees',          delta: 'down', page: 'payments' as Page, accent: '#F59E0B' },
    { label: 'Anomalies',         value: '14',           raw: 14,       sub: '3 critical · 7 warnings', delta: 'down', page: 'anomalies' as Page, accent: '#DC2626' },
    { label: 'Payroll Progress',  value: '82%',          raw: 82,       sub: 'On track',              delta: 'up',   page: 'review-approval' as Page, accent: '#2196F3' },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>

      {/* ── Hero Banner ── */}
      <div style={{
        background: 'linear-gradient(135deg, #172033 0%, #1e2d4a 60%, #1a3560 100%)',
        borderRadius: 16, padding: '24px 28px',
        position: 'relative', overflow: 'hidden',
      }}>
        {/* decorative grid */}
        <div style={{ position: 'absolute', inset: 0, opacity: 0.04, backgroundImage: 'linear-gradient(#fff 1px,transparent 1px),linear-gradient(90deg,#fff 1px,transparent 1px)', backgroundSize: '32px 32px' }} />
        {/* glow */}
        <div style={{ position: 'absolute', top: -60, right: -60, width: 260, height: 260, borderRadius: '50%', background: 'radial-gradient(circle, rgba(33,150,243,0.25) 0%, transparent 70%)', pointerEvents: 'none' }} />

        <div style={{ position: 'relative', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
              <div style={{ width: 7, height: 7, borderRadius: '50%', background: '#4ADE80' }} />
              <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)', fontWeight: 500, letterSpacing: '0.05em', textTransform: 'uppercase' }}>Live · Shrawan 2083</span>
            </div>
            <h1 style={{ fontSize: 26, fontWeight: 800, color: '#fff', letterSpacing: '-0.5px', marginBottom: 4 }}>Payroll Overview</h1>
            <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.5)' }}>Synkoros Pvt. Ltd. · FY 2083/84 · {N} employees in scope</p>
          </div>
          <button onClick={() => onNavigate('salary-calculation')}
            style={{ background: '#2196F3', color: '#fff', border: 'none', borderRadius: 10, padding: '11px 20px', fontSize: 13, fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 7, boxShadow: '0 4px 14px rgba(33,150,243,0.4)', flexShrink: 0 }}>
            <Play size={13} fill="#fff" /> Start Payroll
          </button>
        </div>

        {/* Lifecycle bar inside hero */}
        <div style={{ position: 'relative', marginTop: 22, background: 'rgba(255,255,255,0.06)', borderRadius: 12, padding: '14px 20px', display: 'flex', alignItems: 'center', gap: 0 }}>
          {lifecycle.map((stage, i) => (
            <div key={stage.id} style={{ display: 'flex', alignItems: 'center', flex: 1 }}>
              <button
                onClick={() => {
                  if (stage.id === 'review' || stage.id === 'approval') onNavigate('review-approval');
                  else if (stage.id === 'payment' || stage.id === 'reconcile') onNavigate('payments');
                }}
                style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, background: 'none', border: 'none', cursor: 'pointer', flex: 1, padding: '4px 0' }}
              >
                <div style={{
                  width: 30, height: 30, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                  background: stage.status === 'done' ? '#16A34A' : stage.status === 'warning' ? '#F59E0B' : stage.status === 'active' ? '#2196F3' : 'rgba(255,255,255,0.12)',
                  boxShadow: stage.status === 'active' ? '0 0 0 4px rgba(33,150,243,0.2)' : 'none',
                  transition: 'all 0.2s',
                }}>
                  {stage.status === 'done'    && <CheckCircle size={14} color="#fff" strokeWidth={2.5} />}
                  {stage.status === 'warning' && <AlertTriangle size={13} color="#fff" strokeWidth={2.5} />}
                  {stage.status === 'active'  && <div style={{ width: 9, height: 9, borderRadius: '50%', background: '#fff' }} />}
                  {stage.status === 'pending' && <div style={{ width: 7, height: 7, borderRadius: '50%', background: 'rgba(255,255,255,0.3)' }} />}
                </div>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: 11, fontWeight: 600, color: stage.status === 'pending' ? 'rgba(255,255,255,0.3)' : '#fff', whiteSpace: 'nowrap' }}>{stage.label}</div>
                  <div style={{ fontSize: 10, color: stage.status === 'warning' ? '#FDE68A' : stage.status === 'active' ? '#93C5FD' : 'rgba(255,255,255,0.35)', marginTop: 1 }}>{stage.detail}</div>
                </div>
              </button>
              {i < lifecycle.length - 1 && (
                <div style={{ height: 2, width: 24, flexShrink: 0, marginBottom: 22, borderRadius: 2,
                  background: stage.status === 'done' ? '#16A34A' : stage.status === 'warning' ? '#F59E0B' : lifecycle[i + 1].status !== 'pending' ? '#2196F3' : 'rgba(255,255,255,0.12)',
                }} />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* ── KPI Grid ── */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10 }}>
        {kpis.map((kpi, i) => (
          <div key={kpi.label}
            onClick={() => onNavigate(kpi.page)}
            className="lift"
            style={{
              background: '#fff', border: `1px solid ${kpi.page === 'anomalies' && kpi.raw > 0 ? '#FCA5A5' : '#E5E7EB'}`,
              borderRadius: 12, padding: '16px 18px', cursor: 'pointer',
              borderTop: `3px solid ${kpi.accent}`,
              animation: mounted ? `countUp 0.3s ease ${i * 0.04}s both` : 'none',
            }}>
            <div style={{ fontSize: 11, fontWeight: 600, color: '#667085', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 8 }}>{kpi.label}</div>
            <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 6 }}>
              <div style={{ fontSize: kpi.label === 'Total Payroll' || kpi.label === 'Paid' || kpi.label === 'Pending Payment' ? 20 : 24, fontWeight: 800, color: kpi.label === 'Anomalies' && kpi.raw > 0 ? '#DC2626' : '#172033', letterSpacing: '-0.5px', lineHeight: 1 }}>
                {kpi.value}
              </div>
              {kpi.delta === 'up'   && <ArrowUpRight size={16} color="#16A34A" />}
              {kpi.delta === 'down' && <ArrowDownRight size={16} color="#DC2626" />}
            </div>
            <div style={{ fontSize: 11, color: '#9CA3AF', display: 'flex', alignItems: 'center', gap: 4 }}>
              {kpi.label === 'Anomalies' && kpi.raw > 0 && <span className="pulse-dot" style={{ marginRight: 4 }} />}
              {kpi.sub}
            </div>
          </div>
        ))}
      </div>

      {/* ── Charts Row 1: Trend + Health ── */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: 16 }}>

        {/* Area trend chart */}
        <div style={{ background: '#fff', border: '1px solid #E5E7EB', borderRadius: 14, padding: '20px 24px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 }}>
            <div>
              <div style={{ fontSize: 14, fontWeight: 700, color: '#172033' }}>Payroll Cost Trend</div>
              <div style={{ fontSize: 12, color: '#9CA3AF', marginTop: 2 }}>Gross vs Net · Last 7 months</div>
            </div>
            <div style={{ display: 'flex', gap: 4 }}>
              {(['month', 'quarter', 'year'] as const).map(r => (
                <button key={r} onClick={() => setTimeRange(r)}
                  style={{ padding: '4px 10px', borderRadius: 100, border: 'none', fontSize: 11, fontWeight: 500, cursor: 'pointer', textTransform: 'capitalize',
                    background: timeRange === r ? '#172033' : '#F3F4F6',
                    color: timeRange === r ? '#fff' : '#6B7280' }}>
                  {r}
                </button>
              ))}
            </div>
          </div>
          <div style={{ display: 'flex', gap: 20, marginBottom: 16 }}>
            <div>
              <div style={{ fontSize: 10, color: '#9CA3AF', textTransform: 'uppercase', letterSpacing: '0.05em' }}>This Month</div>
              <div style={{ fontSize: 20, fontWeight: 800, color: '#172033' }}>NPR 18.42 L</div>
              <div style={{ fontSize: 11, color: '#16A34A', display: 'flex', alignItems: 'center', gap: 3 }}><TrendingUp size={11} /> +3.2%</div>
            </div>
            <div style={{ width: 1, background: '#F3F4F6' }} />
            <div>
              <div style={{ fontSize: 10, color: '#9CA3AF', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Previous</div>
              <div style={{ fontSize: 20, fontWeight: 800, color: '#9CA3AF' }}>NPR 17.85 L</div>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={180}>
            <AreaChart data={payrollTrend} margin={{ top: 0, right: 4, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="gradGross" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#2196F3" stopOpacity={0.12} />
                  <stop offset="95%" stopColor="#2196F3" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gradNet" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#16A34A" stopOpacity={0.1} />
                  <stop offset="95%" stopColor="#16A34A" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: '#9CA3AF' }} axisLine={false} tickLine={false} tickFormatter={v => `${(v / 100000).toFixed(1)}L`} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="gross" name="Gross" stroke="#2196F3" strokeWidth={2.5} fill="url(#gradGross)" dot={false} />
              <Area type="monotone" dataKey="net"   name="Net"   stroke="#16A34A" strokeWidth={2.5} fill="url(#gradNet)"   dot={false} />
            </AreaChart>
          </ResponsiveContainer>
          <div style={{ display: 'flex', gap: 20, marginTop: 10 }}>
            {[{ color: '#2196F3', label: 'Gross Salary' }, { color: '#16A34A', label: 'Net Salary' }].map(l => (
              <div key={l.label} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, color: '#667085' }}>
                <div style={{ width: 24, height: 3, background: l.color, borderRadius: 2 }} />
                {l.label}
              </div>
            ))}
          </div>
        </div>

        {/* Payroll Health */}
        <div style={{ background: '#fff', border: '1px solid #E5E7EB', borderRadius: 14, padding: '20px 22px', display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 14, fontWeight: 700, color: '#172033', marginBottom: 16 }}>Payroll Health</div>

          {/* SVG Donut */}
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 14 }}>
            <svg width={110} height={110} style={{ overflow: 'visible' }}>
              <circle cx={55} cy={55} r={44} fill="none" stroke="#F3F4F6" strokeWidth={9} />
              <circle cx={55} cy={55} r={44} fill="none" stroke="#2196F3" strokeWidth={9}
                strokeDasharray={`${2 * Math.PI * 44 * 0.92} ${2 * Math.PI * 44}`}
                strokeLinecap="round" transform="rotate(-90 55 55)" style={{ transition: 'stroke-dasharray 0.8s ease' }} />
              <text x={55} y={50} textAnchor="middle" fontSize={20} fontWeight={800} fill="#172033" fontFamily="Inter">92%</text>
              <text x={55} y={66} textAnchor="middle" fontSize={10} fill="#9CA3AF" fontFamily="Inter">Readiness</text>
            </svg>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 7, flex: 1, marginBottom: 14 }}>
            {healthItems.map(item => (
              <div key={item.label} style={{ display: 'flex', alignItems: 'center', gap: 7, fontSize: 12 }}>
                {item.ok
                  ? <CheckCircle size={13} color="#16A34A" strokeWidth={2.5} />
                  : <AlertTriangle size={13} color="#F59E0B" strokeWidth={2.5} />}
                <span style={{ color: item.ok ? '#374151' : '#D97706', fontWeight: item.ok ? 400 : 500 }}>{item.label}</span>
              </div>
            ))}
          </div>

          <div style={{ background: '#FFF7ED', border: '1px solid #FED7AA', borderRadius: 8, padding: '9px 12px', fontSize: 11, color: '#92400E', lineHeight: 1.5, marginBottom: 10 }}>
            Payroll cannot be approved until <strong>14 issues</strong> are resolved.
          </div>
          <button onClick={() => onNavigate('anomalies')}
            style={{ background: '#FEF3C7', border: '1px solid #FDE68A', borderRadius: 8, padding: '9px 0', fontSize: 12, fontWeight: 700, color: '#92400E', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 5, width: '100%' }}>
            View 14 Issues <ChevronRight size={13} />
          </button>
        </div>
      </div>

      {/* ── Charts Row 2: Dept Bar + Payment Mix ── */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 260px', gap: 16 }}>

        {/* Dept bar */}
        <div style={{ background: '#fff', border: '1px solid #E5E7EB', borderRadius: 14, padding: '20px 24px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
            <div>
              <div style={{ fontSize: 14, fontWeight: 700, color: '#172033' }}>Department Payroll</div>
              <div style={{ fontSize: 12, color: '#9CA3AF' }}>Shrawan 2083 · All departments</div>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={departmentPayroll} margin={{ top: 0, right: 0, left: -14, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" horizontal vertical={false} />
              <XAxis dataKey="department" tick={{ fontSize: 10, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: '#9CA3AF' }} axisLine={false} tickLine={false} tickFormatter={v => `${(v / 100000).toFixed(1)}L`} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="amount" name="Payroll" fill="#2196F3" radius={[5, 5, 0, 0]} maxBarSize={36}>
                {departmentPayroll.map((_, i) => (
                  <Cell key={i} fill={`rgba(33,150,243,${0.4 + (i / departmentPayroll.length) * 0.6})`} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Payment Mix Donut */}
        <div style={{ background: '#fff', border: '1px solid #E5E7EB', borderRadius: 14, padding: '20px 22px' }}>
          <div style={{ fontSize: 14, fontWeight: 700, color: '#172033', marginBottom: 4 }}>Payment Mix</div>
          <div style={{ fontSize: 12, color: '#9CA3AF', marginBottom: 16 }}>By method</div>
          <ResponsiveContainer width="100%" height={120}>
            <PieChart>
              <Pie data={paymentMix} cx="50%" cy="50%" innerRadius={36} outerRadius={56} paddingAngle={3} dataKey="value">
                {paymentMix.map((entry, i) => <Cell key={i} fill={entry.color} />)}
              </Pie>
              <Tooltip formatter={(v: any) => [`NPR ${Number(v).toLocaleString()}`, '']} contentStyle={{ fontSize: 11, borderRadius: 8, border: '1px solid #E5E7EB' }} />
            </PieChart>
          </ResponsiveContainer>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 10 }}>
            {paymentMix.map(item => (
              <div key={item.name} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12 }}>
                <div style={{ width: 10, height: 10, borderRadius: 3, background: item.color, flexShrink: 0 }} />
                <span style={{ color: '#374151', flex: 1 }}>{item.name}</span>
                <span style={{ fontWeight: 600, color: '#172033', fontVariantNumeric: 'tabular-nums' }}>
                  {fmtL(item.value)} L
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── OT Trend ── */}
      <div style={{ background: '#fff', border: '1px solid #E5E7EB', borderRadius: 14, padding: '20px 24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
          <div>
            <div style={{ fontSize: 14, fontWeight: 700, color: '#172033' }}>Overtime Cost Trend</div>
            <div style={{ fontSize: 12, color: '#9CA3AF', marginTop: 2 }}>Monthly OT expenditure · Shrawan 2083 highest at NPR 1.18 L</div>
          </div>
          <div style={{ fontSize: 12, color: '#DC2626', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 4 }}>
            <TrendingUp size={13} /> +15.7% vs last month
          </div>
        </div>
        <ResponsiveContainer width="100%" height={140}>
          <BarChart data={overtimeTrend} margin={{ top: 0, right: 0, left: -16, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" horizontal vertical={false} />
            <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 10, fill: '#9CA3AF' }} axisLine={false} tickLine={false} tickFormatter={v => `${(v / 1000).toFixed(0)}K`} />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="amount" name="OT Cost" fill="#F59E0B" radius={[4, 4, 0, 0]} maxBarSize={40} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* ── Alert Banners ── */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10 }}>
        {[
          { icon: <AlertTriangle size={15} />, title: '14 anomalies require attention', sub: 'Review before approval', color: '#D97706', bg: '#FFFBEB', border: '#FDE68A', page: 'anomalies' as Page },
          { icon: <CreditCard size={15} />, title: '8 employees missing bank accounts', sub: 'Update before payment run', color: '#DC2626', bg: '#FEF2F2', border: '#FCA5A5', page: 'payments' as Page },
          { icon: <Shield size={15} />, title: 'Finance approval pending', sub: 'Anil Pradhan · Finance Manager', color: '#2196F3', bg: '#EFF6FF', border: '#BFDBFE', page: 'review-approval' as Page },
        ].map(alert => (
          <div key={alert.title} onClick={() => onNavigate(alert.page)}
            style={{ background: alert.bg, border: `1px solid ${alert.border}`, borderRadius: 10, padding: '14px 16px', cursor: 'pointer', display: 'flex', alignItems: 'flex-start', gap: 12, transition: 'opacity 0.15s' }}
            onMouseEnter={e => (e.currentTarget as HTMLDivElement).style.opacity = '0.85'}
            onMouseLeave={e => (e.currentTarget as HTMLDivElement).style.opacity = '1'}>
            <div style={{ width: 30, height: 30, borderRadius: 8, background: `${alert.color}18`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: alert.color, flexShrink: 0 }}>{alert.icon}</div>
            <div>
              <div style={{ fontSize: 12, fontWeight: 600, color: '#172033', lineHeight: 1.4 }}>{alert.title}</div>
              <div style={{ fontSize: 11, color: '#667085', marginTop: 2 }}>{alert.sub}</div>
            </div>
            <ChevronRight size={14} color={alert.color} style={{ marginLeft: 'auto', flexShrink: 0, marginTop: 8 }} />
          </div>
        ))}
      </div>

    </div>
  );
}
