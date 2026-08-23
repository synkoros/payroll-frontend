export function SkeletonCard() {
  return (
    <div style={{ background: '#fff', border: '1px solid #E5E7EB', borderRadius: 12, padding: '16px 20px' }}>
      <div className="skeleton" style={{ height: 12, width: '40%', marginBottom: 12 }} />
      <div className="skeleton" style={{ height: 28, width: '60%', marginBottom: 8 }} />
      <div className="skeleton" style={{ height: 10, width: '30%' }} />
    </div>
  );
}

export function SkeletonRow() {
  return (
    <div style={{ display: 'flex', gap: 16, padding: '12px 16px', borderBottom: '1px solid #F3F4F6', alignItems: 'center' }}>
      <div className="skeleton" style={{ height: 32, width: 32, borderRadius: '50%', flexShrink: 0 }} />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 6 }}>
        <div className="skeleton" style={{ height: 12, width: '45%' }} />
        <div className="skeleton" style={{ height: 10, width: '25%' }} />
      </div>
      {[1, 2, 3, 4].map(i => (
        <div key={i} className="skeleton" style={{ height: 12, width: 70 }} />
      ))}
    </div>
  );
}
