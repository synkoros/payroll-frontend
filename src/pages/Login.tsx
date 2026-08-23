import { useState } from 'react';
import { Building2, Eye, EyeOff, Lock, LogIn, User, AlertCircle } from 'lucide-react';
import { login, type Session } from '../auth';

interface Props {
  onLogin: (session: Session) => void;
}

export default function Login({ onLogin }: Props) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!username.trim() || !password) {
      setError('Please enter both username and password.');
      return;
    }
    setLoading(true);
    // Simulate auth latency for UX parity with real backend
    setTimeout(() => {
      const session = login(username, password);
      if (session) {
        onLogin(session);
      } else {
        setError('Invalid username or password.');
        setLoading(false);
      }
    }, 500);
  };

  const inputStyle = (hasError: boolean): React.CSSProperties => ({
    width: '100%', padding: '11px 12px 11px 38px', border: `1px solid ${hasError ? '#FCA5A5' : '#E5E7EB'}`,
    borderRadius: 9, fontSize: 13, outline: 'none', background: '#fff', color: '#172033', boxSizing: 'border-box',
    transition: 'border-color 0.12s',
  });

  return (
    <div style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: 'linear-gradient(135deg, #172033 0%, #1e2d4a 60%, #1a3560 100%)',
      fontFamily: "'Inter', system-ui, sans-serif", padding: 20, position: 'relative', overflow: 'hidden',
    }}>
      {/* Decorative grid + glow */}
      <div style={{ position: 'absolute', inset: 0, opacity: 0.04, backgroundImage: 'linear-gradient(#fff 1px,transparent 1px),linear-gradient(90deg,#fff 1px,transparent 1px)', backgroundSize: '32px 32px' }} />
      <div style={{ position: 'absolute', top: -120, right: -80, width: 380, height: 380, borderRadius: '50%', background: 'radial-gradient(circle, rgba(33,150,243,0.25) 0%, transparent 70%)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', bottom: -140, left: -80, width: 360, height: 360, borderRadius: '50%', background: 'radial-gradient(circle, rgba(33,150,243,0.15) 0%, transparent 70%)', pointerEvents: 'none' }} />

      <div style={{ position: 'relative', width: '100%', maxWidth: 400 }}>
        {/* Brand */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10, marginBottom: 26 }}>
          <div style={{ width: 52, height: 52, borderRadius: 14, background: 'linear-gradient(135deg, #1976D2, #42A5F5)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 8px 24px rgba(33,150,243,0.4)' }}>
            <Building2 size={24} color="#fff" />
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 20, fontWeight: 800, color: '#fff', letterSpacing: '-0.4px' }}>HR Payroll</div>
            <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)', fontWeight: 500 }}>Admin Dashboard</div>
          </div>
        </div>

        {/* Card */}
        <form onSubmit={handleSubmit} className="slide-in-up" style={{
          background: '#fff', borderRadius: 16, padding: 28,
          boxShadow: '0 24px 60px rgba(0,0,0,0.35)', border: '1px solid rgba(255,255,255,0.1)',
        }}>
          <div style={{ fontSize: 17, fontWeight: 800, color: '#172033', marginBottom: 4 }}>Sign in</div>
          <div style={{ fontSize: 13, color: '#667085', marginBottom: 22 }}>Enter your administrator credentials to continue.</div>

          {error && (
            <div style={{ background: '#FEF2F2', border: '1px solid #FCA5A5', borderRadius: 8, padding: '9px 12px', fontSize: 12, color: '#B91C1C', display: 'flex', gap: 7, alignItems: 'flex-start', marginBottom: 14 }}>
              <AlertCircle size={14} style={{ flexShrink: 0, marginTop: 1 }} />{error}
            </div>
          )}

          <label style={{ display: 'block', fontSize: 11, fontWeight: 700, color: '#667085', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 6 }}>Username</label>
          <div style={{ position: 'relative', marginBottom: 16 }}>
            <User size={15} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: '#9CA3AF', pointerEvents: 'none' }} />
            <input
              value={username}
              onChange={e => setUsername(e.target.value)}
              placeholder="admin"
              autoComplete="username"
              autoFocus
              style={inputStyle(!!error)}
              onFocus={e => (e.target as HTMLInputElement).style.borderColor = '#2196F3'}
              onBlur={e => (e.target as HTMLInputElement).style.borderColor = error ? '#FCA5A5' : '#E5E7EB'}
            />
          </div>

          <label style={{ display: 'block', fontSize: 11, fontWeight: 700, color: '#667085', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 6 }}>Password</label>
          <div style={{ position: 'relative', marginBottom: 8 }}>
            <Lock size={15} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: '#9CA3AF', pointerEvents: 'none' }} />
            <input
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="••••••••"
              autoComplete="current-password"
              style={{ ...inputStyle(!!error), paddingRight: 40 }}
              onFocus={e => (e.target as HTMLInputElement).style.borderColor = '#2196F3'}
              onBlur={e => (e.target as HTMLInputElement).style.borderColor = error ? '#FCA5A5' : '#E5E7EB'}
            />
            <button
              type="button"
              onClick={() => setShowPassword(s => !s)}
              style={{ position: 'absolute', right: 10, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: '#9CA3AF', padding: 4, display: 'flex' }}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
            </button>
          </div>

          <button
            type="submit"
            disabled={loading}
            style={{
              width: '100%', marginTop: 16, padding: '12px 0', background: loading ? '#60B4FF' : 'linear-gradient(135deg, #1976D2, #2196F3)',
              border: 'none', borderRadius: 9, color: '#fff', fontSize: 14, fontWeight: 700, cursor: loading ? 'wait' : 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7,
              boxShadow: '0 4px 14px rgba(33,150,243,0.4)', transition: 'all 0.15s',
            }}
          >
            {loading
              ? <><span style={{ width: 14, height: 14, border: '2px solid rgba(255,255,255,0.4)', borderTopColor: '#fff', borderRadius: '50%', animation: 'spin 0.8s linear infinite', display: 'inline-block' }} />Signing in…</>
              : <><LogIn size={15} />Sign in to Dashboard</>}
          </button>
        </form>
      </div>
    </div>
  );
}
