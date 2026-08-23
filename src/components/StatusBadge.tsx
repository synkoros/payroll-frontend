interface StatusBadgeProps {
  status: string;
  size?: 'sm' | 'md';
}

const statusConfig: Record<string, { label: string; bg: string; text: string; dot: string }> = {
  calculated: { label: 'Calculated', bg: '#EFF6FF', text: '#1D4ED8', dot: '#3B82F6' },
  approved: { label: 'Approved', bg: '#F0FDF4', text: '#15803D', dot: '#16A34A' },
  paid: { label: 'Paid', bg: '#F0FDF4', text: '#15803D', dot: '#16A34A' },
  pending: { label: 'Pending', bg: '#F9FAFB', text: '#374151', dot: '#9CA3AF' },
  anomaly: { label: 'Review Required', bg: '#FFF7ED', text: '#C2410C', dot: '#F97316' },
  draft: { label: 'Draft', bg: '#F9FAFB', text: '#6B7280', dot: '#9CA3AF' },
  processing: { label: 'Processing', bg: '#EFF6FF', text: '#1D4ED8', dot: '#3B82F6' },
  failed: { label: 'Failed', bg: '#FEF2F2', text: '#B91C1C', dot: '#DC2626' },
  open: { label: 'Open', bg: '#FFF7ED', text: '#C2410C', dot: '#F97316' },
  resolved: { label: 'Resolved', bg: '#F0FDF4', text: '#15803D', dot: '#16A34A' },
  ignored: { label: 'Ignored', bg: '#F9FAFB', text: '#6B7280', dot: '#9CA3AF' },
  critical: { label: 'Critical', bg: '#FEF2F2', text: '#B91C1C', dot: '#DC2626' },
  warning: { label: 'Warning', bg: '#FFF7ED', text: '#C2410C', dot: '#F97316' },
  review: { label: 'Review', bg: '#F5F3FF', text: '#6D28D9', dot: '#7C3AED' },
  partially_paid: { label: 'Partially Paid', bg: '#F5F3FF', text: '#6D28D9', dot: '#7C3AED' },
};

export default function StatusBadge({ status, size = 'md' }: StatusBadgeProps) {
  const config = statusConfig[status] || { label: status, bg: '#F9FAFB', text: '#374151', dot: '#9CA3AF' };
  const padding = size === 'sm' ? '2px 8px' : '3px 10px';
  const fontSize = size === 'sm' ? '11px' : '12px';

  return (
    <span style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: '5px',
      padding,
      background: config.bg,
      color: config.text,
      borderRadius: '100px',
      fontSize,
      fontWeight: 500,
      letterSpacing: '0.01em',
      whiteSpace: 'nowrap',
    }}>
      <span style={{ width: 6, height: 6, borderRadius: '50%', background: config.dot, flexShrink: 0 }} />
      {config.label}
    </span>
  );
}
