import { useState, useEffect } from 'react';
import {
  LayoutDashboard, PlayCircle, Calculator, AlertTriangle,
  CheckSquare, CreditCard, BarChart3, ClipboardList,
  Bell, Search, HelpCircle, ChevronLeft, ChevronRight,
  Building2, X, Menu, LogOut
} from 'lucide-react';
import type { Page } from './types';
import { getSession, logout as authLogout, type Session } from './auth';
import { useStore } from './store';
import Login from './pages/Login';
import Overview from './pages/Overview';
import PayrollRuns from './pages/PayrollRuns';
import SalaryCalculation from './pages/SalaryCalculation';
import Anomalies from './pages/Anomalies';
import ReviewApproval from './pages/ReviewApproval';
import Payments from './pages/Payments';
import Reports from './pages/Reports';
import AuditTrail from './pages/AuditTrail';

const navItems: { id: Page; label: string; icon: React.ReactNode; badge?: string }[] = [
  { id: 'overview',           label: 'Overview',           icon: <LayoutDashboard size={16} /> },
  { id: 'payroll-runs',       label: 'Payroll Runs',       icon: <PlayCircle size={16} /> },
  { id: 'salary-calculation', label: 'Salary Calculation', icon: <Calculator size={16} /> },
  { id: 'anomalies',          label: 'Anomalies',          icon: <AlertTriangle size={16} />, badge: '14' },
  { id: 'review-approval',    label: 'Review & Approval',  icon: <CheckSquare size={16} /> },
  { id: 'payments',           label: 'Payments',           icon: <CreditCard size={16} /> },
  { id: 'reports',            label: 'Reports',            icon: <BarChart3 size={16} /> },
  { id: 'audit-trail',        label: 'Audit Trail',        icon: <ClipboardList size={16} /> },
];

const mobileNav = [
  { id: 'overview' as Page,           label: 'Home',      icon: <LayoutDashboard size={20} /> },
  { id: 'anomalies' as Page,          label: 'Issues',    icon: <AlertTriangle size={20} />, badge: '14' },
  { id: 'salary-calculation' as Page, label: 'Salaries',  icon: <Calculator size={20} /> },
  { id: 'payments' as Page,           label: 'Payments',  icon: <CreditCard size={20} /> },
  { id: 'reports' as Page,            label: 'Reports',   icon: <BarChart3 size={20} /> },
];

const periods = ['Shrawan 2083', 'Bhadra 2083', 'Ashwin 2083'];
const notifications = [
  { msg: '14 payroll anomalies require attention.', type: 'warning', page: 'anomalies' as Page },
  { msg: '8 employees have missing bank accounts.',  type: 'error',   page: 'payments' as Page },
  { msg: 'Finance approval is pending.',             type: 'info',    page: 'review-approval' as Page },
  { msg: 'Bank posting file ready for upload.',       type: 'info',    page: 'payments' as Page },
];

type Toast = { id: number; msg: string; type: string };

const PAGES: Page[] = ['overview', 'payroll-runs', 'salary-calculation', 'anomalies', 'review-approval', 'payments', 'reports', 'audit-trail'];

function pageFromHash(): Page {
  const h = window.location.hash.replace(/^#\/?/, '') as Page;
  return PAGES.includes(h) ? h : 'overview';
}

export default function App() {
  const [session, setSession] = useState<Session | null>(() => getSession());
  const { resetDemo } = useStore();
  const [page, setPage] = useState<Page>(pageFromHash);
  const [periodIdx, setPeriodIdx] = useState(0);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [notifOpen, setNotifOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 769);

  useEffect(() => {
    const handler = () => setIsMobile(window.innerWidth < 769);
    window.addEventListener('resize', handler);
    return () => window.removeEventListener('resize', handler);
  }, []);

  useEffect(() => {
    const onHash = () => setPage(pageFromHash());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  if (!session) return <Login onLogin={setSession} />;

  const handleLogout = () => {
    authLogout();
    setSession(null);
    setPage('overview');
  };

  const handleResetDemo = () => {
    resetDemo();
    addToast('Demo data has been reset.', 'success');
  };

  const addToast = (msg: string, type = 'info') => {
    const id = Date.now();
    setToasts(t => [...t, { id, msg, type }]);
    setTimeout(() => setToasts(t => t.filter(x => x.id !== id)), 3500);
  };

  const navigate = (p: Page) => {
    if (`#/${p}` !== window.location.hash) window.location.hash = `/${p}`;
    setPage(p);
    setSidebarOpen(false);
  };

  const pageTitle = navItems.find(n => n.id === page)?.label || page;

  const PageComponent = () => {
    switch (page) {
      case 'overview':           return <Overview onNavigate={navigate} />;
      case 'payroll-runs':       return <PayrollRuns />;
      case 'salary-calculation': return <SalaryCalculation />;
      case 'anomalies':          return <Anomalies />;
      case 'review-approval':    return <ReviewApproval />;
      case 'payments':           return <Payments />;
      case 'reports':            return <Reports />;
      case 'audit-trail':        return <AuditTrail />;
      default:                   return <Overview onNavigate={navigate} />;
    }
  };

  const Sidebar = ({ floating }: { floating?: boolean }) => (
    <aside style={{
      width: 224,
      background: '#111827',
      display: 'flex',
      flexDirection: 'column',
      height: '100%',
      ...(floating ? {
        position: 'fixed', top: 0, left: 0, zIndex: 60,
        boxShadow: '8px 0 40px rgba(0,0,0,0.2)',
        animation: 'slideInRight 0.2s ease',
      } : {}),
    }}>
      {/* Logo */}
      <div style={{ padding: '18px 16px 14px', borderBottom: '1px solid rgba(255,255,255,0.07)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
          <div style={{ width: 30, height: 30, borderRadius: 8, background: 'linear-gradient(135deg, #1976D2, #42A5F5)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 10px rgba(33,150,243,0.4)' }}>
            <Building2 size={14} color="#fff" />
          </div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 800, color: '#fff', letterSpacing: '-0.2px' }}>HR Payroll</div>
            <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.35)', fontWeight: 500 }}>Enterprise</div>
          </div>
        </div>
        {floating && (
          <button onClick={() => setSidebarOpen(false)} style={{ background: 'rgba(255,255,255,0.08)', border: 'none', borderRadius: '50%', width: 26, height: 26, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: 'rgba(255,255,255,0.6)' }}>
            <X size={13} />
          </button>
        )}
      </div>

      {/* Company/Period */}
      <div style={{ padding: '14px 16px', borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
        <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.35)', textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: 600, marginBottom: 4 }}>Company</div>
        <div style={{ fontSize: 12, fontWeight: 700, color: '#fff', marginBottom: 10, lineHeight: 1.3 }}>Synkoros Pvt. Ltd.</div>
        <div style={{ background: 'rgba(255,255,255,0.07)', borderRadius: 8, padding: '7px 10px', display: 'flex', alignItems: 'center', gap: 0 }}>
          <button onClick={() => setPeriodIdx(i => Math.max(0, i - 1))} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'rgba(255,255,255,0.35)', padding: '0 4px', lineHeight: 1 }}>
            <ChevronLeft size={13} />
          </button>
          <span style={{ flex: 1, fontSize: 11, fontWeight: 700, color: '#fff', textAlign: 'center', letterSpacing: '0.01em' }}>{periods[periodIdx]}</span>
          <button onClick={() => setPeriodIdx(i => Math.min(periods.length - 1, i + 1))} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'rgba(255,255,255,0.35)', padding: '0 4px', lineHeight: 1 }}>
            <ChevronRight size={13} />
          </button>
        </div>
      </div>

      {/* Payroll status indicator */}
      <div style={{ padding: '10px 16px', borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
        <div style={{ background: 'rgba(33,150,243,0.12)', border: '1px solid rgba(33,150,243,0.2)', borderRadius: 8, padding: '8px 12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6 }}>
            <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#4ADE80' }} />
            <span style={{ fontSize: 10, color: 'rgba(255,255,255,0.5)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Payroll Status</span>
          </div>
          {[
            { label: 'Calculated', ok: true },
            { label: '14 Anomalies', ok: false },
            { label: 'Approval: 72%', ok: null },
            { label: 'Payment: 38%', ok: null },
          ].map(item => (
            <div key={item.label} style={{ display: 'flex', alignItems: 'center', gap: 5, marginBottom: 3, fontSize: 11 }}>
              <span style={{ color: item.ok === true ? '#4ADE80' : item.ok === false ? '#FCA5A5' : 'rgba(255,255,255,0.35)', fontSize: 10 }}>
                {item.ok === true ? '✓' : item.ok === false ? '⚠' : '○'}
              </span>
              <span style={{ color: item.ok === true ? 'rgba(255,255,255,0.7)' : item.ok === false ? '#FCA5A5' : 'rgba(255,255,255,0.35)' }}>{item.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: '12px 8px', overflowY: 'auto' }}>
        <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.25)', textTransform: 'uppercase', letterSpacing: '0.07em', padding: '4px 8px 10px', fontWeight: 700 }}>Payroll Module</div>
        {navItems.map(item => {
          const active = page === item.id;
          return (
            <button key={item.id} onClick={() => navigate(item.id)}
              style={{
                width: '100%', display: 'flex', alignItems: 'center', gap: 9, padding: '8px 10px', borderRadius: 8, border: 'none', cursor: 'pointer', textAlign: 'left', marginBottom: 1,
                background: active ? 'rgba(33,150,243,0.18)' : 'transparent',
                color: active ? '#60B4FF' : 'rgba(255,255,255,0.5)',
                fontSize: 13, fontWeight: active ? 700 : 400,
                transition: 'all 0.12s',
                borderLeft: `2px solid ${active ? '#2196F3' : 'transparent'}`,
              }}
              onMouseEnter={e => { if (!active) (e.currentTarget as HTMLButtonElement).style.background = 'rgba(255,255,255,0.05)'; }}
              onMouseLeave={e => { if (!active) (e.currentTarget as HTMLButtonElement).style.background = 'transparent'; }}>
              <span style={{ flexShrink: 0 }}>{item.icon}</span>
              <span style={{ flex: 1 }}>{item.label}</span>
              {item.badge && (
                <span style={{ background: '#DC2626', color: '#fff', borderRadius: 100, padding: '1px 7px', fontSize: 10, fontWeight: 800, letterSpacing: '0.02em' }}>{item.badge}</span>
              )}
            </button>
          );
        })}
      </nav>

      {/* User */}
      <div style={{ padding: '12px 16px', borderTop: '1px solid rgba(255,255,255,0.07)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
          <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'linear-gradient(135deg, #2196F3, #42A5F5)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 800, color: '#fff', flexShrink: 0 }}>{session.initials}</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: '#fff', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{session.name}</div>
            <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.35)' }}>{session.role}</div>
          </div>
          <button onClick={handleLogout} title={`Sign out ${session.username}`}
            style={{ background: 'rgba(255,255,255,0.06)', border: 'none', borderRadius: 7, width: 26, height: 26, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: 'rgba(255,255,255,0.5)', flexShrink: 0 }}
            onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.background = 'rgba(220,38,38,0.25)'; (e.currentTarget as HTMLButtonElement).style.color = '#FCA5A5'; }}
            onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background = 'rgba(255,255,255,0.06)'; (e.currentTarget as HTMLButtonElement).style.color = 'rgba(255,255,255,0.5)'; }}>
            <LogOut size={13} />
          </button>
        </div>
        <button onClick={handleResetDemo}
          style={{ marginTop: 8, width: '100%', background: 'none', border: 'none', cursor: 'pointer', fontSize: 10, fontWeight: 600, color: 'rgba(255,255,255,0.3)', textAlign: 'left', padding: 0, letterSpacing: '0.03em' }}
          onMouseEnter={e => (e.currentTarget as HTMLButtonElement).style.color = 'rgba(255,255,255,0.6)'}
          onMouseLeave={e => (e.currentTarget as HTMLButtonElement).style.color = 'rgba(255,255,255,0.3)'}>
          ↺ Reset demo data
        </button>
      </div>
    </aside>
  );

  return (
    <div style={{ display: 'flex', height: '100vh', background: '#F8FAFC', fontFamily: "'Inter', system-ui, sans-serif", overflow: 'hidden' }}>

      {/* Desktop Sidebar */}
      {!isMobile && <Sidebar />}

      {/* Mobile sidebar overlay */}
      {isMobile && sidebarOpen && (
        <>
          <div onClick={() => setSidebarOpen(false)} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.4)', zIndex: 55, backdropFilter: 'blur(2px)' }} />
          <Sidebar floating />
        </>
      )}

      {/* Main */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', minWidth: 0 }}>

        {/* Top Bar */}
        <header style={{
          height: 54,
          background: '#fff',
          borderBottom: '1px solid #E5E7EB',
          display: 'flex',
          alignItems: 'center',
          padding: '0 20px',
          gap: 12,
          flexShrink: 0,
          position: 'sticky',
          top: 0,
          zIndex: 20,
        }}>
          {/* Mobile hamburger */}
          {isMobile && (
            <button onClick={() => setSidebarOpen(true)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#374151', padding: 4, display: 'flex', alignItems: 'center' }}>
              <Menu size={18} />
            </button>
          )}

          {/* Breadcrumb */}
          <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 6, minWidth: 0 }}>
            <span style={{ fontSize: 12, color: '#9CA3AF' }}>Payroll</span>
            <ChevronRight size={12} color="#D1D5DB" />
            <span style={{ fontSize: 13, fontWeight: 700, color: '#172033', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{pageTitle}</span>
          </div>

          {/* Prototype badge */}
          <div title="All data is demo/sample data" style={{ background: '#FFFBEB', border: '1px solid #FDE68A', borderRadius: 100, padding: '3px 9px', display: 'flex', alignItems: 'center', gap: 5, flexShrink: 0 }}>
            <div style={{ width: 5, height: 5, borderRadius: '50%', background: '#F59E0B' }} />
            <span style={{ fontSize: 10, fontWeight: 700, color: '#92400E', letterSpacing: '0.03em', textTransform: 'uppercase' }}>Prototype · Demo data</span>
          </div>

          {/* Period chip */}
          {!isMobile && (
            <div style={{ background: '#F0FDF4', border: '1px solid #BBF7D0', borderRadius: 100, padding: '4px 12px', display: 'flex', alignItems: 'center', gap: 6, flexShrink: 0 }}>
              <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#16A34A' }} />
              <span style={{ fontSize: 11, fontWeight: 700, color: '#15803D' }}>{periods[periodIdx]} · Active</span>
            </div>
          )}

          {/* Icons */}
          <div style={{ display: 'flex', gap: 2, alignItems: 'center', flexShrink: 0 }}>
            {!isMobile && (
              <button style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 8, color: '#6B7280', borderRadius: 8 }}><Search size={16} /></button>
            )}
            <div style={{ position: 'relative' }}>
              <button onClick={() => setNotifOpen(o => !o)}
                style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 8, color: '#6B7280', borderRadius: 8, position: 'relative' }}>
                <Bell size={16} />
                <span style={{ position: 'absolute', top: 6, right: 6, width: 7, height: 7, background: '#DC2626', borderRadius: '50%', border: '2px solid #fff' }} />
              </button>
              {notifOpen && (
                <>
                  <div onClick={() => setNotifOpen(false)} style={{ position: 'fixed', inset: 0, zIndex: 30 }} />
                  <div style={{ position: 'absolute', right: 0, top: 'calc(100% + 8px)', width: 340, background: '#fff', border: '1px solid #E5E7EB', borderRadius: 14, boxShadow: '0 12px 40px rgba(0,0,0,0.14)', zIndex: 31, overflow: 'hidden' }}>
                    <div style={{ padding: '14px 16px', borderBottom: '1px solid #F3F4F6', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: 13, fontWeight: 700, color: '#172033' }}>Notifications</span>
                      <span style={{ fontSize: 11, color: '#9CA3AF' }}>4 unread</span>
                    </div>
                    {notifications.map((n, i) => (
                      <div key={i} onClick={() => { navigate(n.page); setNotifOpen(false); }}
                        style={{ padding: '12px 16px', borderBottom: i < notifications.length - 1 ? '1px solid #F9FAFB' : 'none', cursor: 'pointer', display: 'flex', gap: 10, alignItems: 'flex-start', transition: 'background 0.1s' }}
                        onMouseEnter={e => (e.currentTarget as HTMLDivElement).style.background = '#F9FAFB'}
                        onMouseLeave={e => (e.currentTarget as HTMLDivElement).style.background = 'transparent'}>
                        <div style={{ width: 7, height: 7, borderRadius: '50%', background: n.type === 'error' ? '#DC2626' : n.type === 'warning' ? '#F59E0B' : '#2196F3', marginTop: 5, flexShrink: 0 }} />
                        <div>
                          <span style={{ fontSize: 12, color: '#374151', lineHeight: 1.5 }}>{n.msg}</span>
                          <div style={{ fontSize: 11, color: '#9CA3AF', marginTop: 2 }}>Just now · click to view</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>
            {!isMobile && (
              <button style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 8, color: '#6B7280', borderRadius: 8 }}><HelpCircle size={16} /></button>
            )}
          </div>
        </header>

        {/* Page Content */}
        <main style={{ flex: 1, overflowY: 'auto', padding: isMobile ? 16 : 24, paddingBottom: isMobile ? 88 : 24 }}>
          <PageComponent />
        </main>
      </div>

      {/* Mobile Bottom Nav */}
      {isMobile && (
        <nav style={{ position: 'fixed', bottom: 0, left: 0, right: 0, height: 64, background: '#fff', borderTop: '1px solid #E5E7EB', display: 'flex', alignItems: 'stretch', zIndex: 40, boxShadow: '0 -4px 20px rgba(0,0,0,0.06)' }}>
          {mobileNav.map(item => {
            const active = page === item.id;
            return (
              <button key={item.id} onClick={() => navigate(item.id)}
                style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 4, background: 'none', border: 'none', cursor: 'pointer', position: 'relative', color: active ? '#2196F3' : '#9CA3AF' }}>
                {active && <div style={{ position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)', width: 32, height: 3, background: '#2196F3', borderRadius: '0 0 3px 3px' }} />}
                {item.icon}
                <span style={{ fontSize: 10, fontWeight: active ? 700 : 400 }}>{item.label}</span>
                {(item as any).badge && !active && (
                  <span style={{ position: 'absolute', top: 8, right: '50%', marginRight: -18, background: '#DC2626', color: '#fff', borderRadius: 100, padding: '0 5px', fontSize: 9, fontWeight: 800 }}>{(item as any).badge}</span>
                )}
              </button>
            );
          })}
        </nav>
      )}

      {/* Toast Notifications */}
      <div style={{ position: 'fixed', bottom: isMobile ? 80 : 24, right: 16, display: 'flex', flexDirection: 'column', gap: 8, zIndex: 100, maxWidth: 320 }}>
        {toasts.map(toast => (
          <div key={toast.id} style={{
            background: '#1F2937', color: '#fff', padding: '12px 16px', borderRadius: 10, fontSize: 13,
            boxShadow: '0 8px 24px rgba(0,0,0,0.2)', display: 'flex', alignItems: 'center', gap: 10,
            animation: 'slideInRight 0.2s ease',
            borderLeft: `3px solid ${toast.type === 'success' ? '#16A34A' : toast.type === 'error' ? '#DC2626' : '#2196F3'}`,
          }}>
            <span style={{ flex: 1, lineHeight: 1.4 }}>{toast.msg}</span>
            <button onClick={() => setToasts(t => t.filter(x => x.id !== toast.id))}
              style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'rgba(255,255,255,0.4)', padding: 0, flexShrink: 0 }}><X size={14} /></button>
          </div>
        ))}
      </div>

      <style>{`
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
}
