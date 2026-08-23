import { type ReactNode } from 'react';

interface KPICardProps {
  label: string;
  value: string;
  sub?: string;
  subColor?: string;
  icon?: ReactNode;
  alert?: boolean;
  onClick?: () => void;
  highlight?: boolean;
}

export default function KPICard({ label, value, sub, subColor, icon, alert, onClick, highlight }: KPICardProps) {
  return (
    <div
      onClick={onClick}
      style={{
        background: highlight ? '#2196F3' : '#FFFFFF',
        border: alert ? '1px solid #FED7AA' : highlight ? 'none' : '1px solid #E5E7EB',
        borderRadius: 12,
        padding: '16px 20px',
        cursor: onClick ? 'pointer' : 'default',
        transition: 'box-shadow 0.15s, transform 0.1s',
        boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
        minWidth: 0,
      }}
      onMouseEnter={e => {
        if (onClick) {
          (e.currentTarget as HTMLDivElement).style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)';
          (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-1px)';
        }
      }}
      onMouseLeave={e => {
        (e.currentTarget as HTMLDivElement).style.boxShadow = '0 1px 3px rgba(0,0,0,0.05)';
        (e.currentTarget as HTMLDivElement).style.transform = 'translateY(0)';
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
        <span style={{ fontSize: 12, fontWeight: 500, color: highlight ? 'rgba(255,255,255,0.8)' : '#667085', letterSpacing: '0.02em', textTransform: 'uppercase' }}>
          {label}
        </span>
        {icon && <span style={{ color: highlight ? 'rgba(255,255,255,0.8)' : '#9CA3AF' }}>{icon}</span>}
      </div>
      <div style={{ fontSize: 26, fontWeight: 700, color: highlight ? '#FFFFFF' : '#172033', letterSpacing: '-0.5px', fontVariantNumeric: 'tabular-nums', lineHeight: 1 }}>
        {value}
      </div>
      {sub && (
        <div style={{ fontSize: 12, color: highlight ? 'rgba(255,255,255,0.75)' : (subColor || '#667085'), marginTop: 6, fontWeight: 500 }}>
          {sub}
        </div>
      )}
    </div>
  );
}
