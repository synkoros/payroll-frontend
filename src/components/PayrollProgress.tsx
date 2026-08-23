import { Check, AlertTriangle } from 'lucide-react';

interface Stage {
  id: string;
  label: string;
  status: 'completed' | 'warning' | 'active' | 'pending';
  detail?: string;
}

const stages: Stage[] = [
  { id: 'attendance', label: 'Attendance', status: 'completed', detail: '486 / 486' },
  { id: 'calculation', label: 'Calculation', status: 'completed', detail: '486 / 486' },
  { id: 'review', label: 'Review', status: 'warning', detail: '14 Issues' },
  { id: 'approval', label: 'Approval', status: 'active', detail: '72%' },
  { id: 'payment', label: 'Payment', status: 'active', detail: '38%' },
  { id: 'completed', label: 'Completed', status: 'pending', detail: 'Pending' },
];

interface Props {
  onStageClick?: (id: string) => void;
}

export default function PayrollProgress({ onStageClick }: Props) {
  return (
    <div style={{ background: '#fff', border: '1px solid #E5E7EB', borderRadius: 12, padding: '20px 24px' }}>
      <div style={{ fontSize: 13, fontWeight: 600, color: '#172033', marginBottom: 20 }}>Payroll Lifecycle</div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 0 }}>
        {stages.map((stage, i) => (
          <div key={stage.id} style={{ display: 'flex', alignItems: 'center', flex: 1 }}>
            <div
              onClick={() => onStageClick?.(stage.id)}
              style={{ cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, flex: 1 }}
            >
              <div style={{
                width: 32, height: 32, borderRadius: '50%',
                background: stage.status === 'completed' ? '#16A34A' : stage.status === 'warning' ? '#F59E0B' : stage.status === 'active' ? '#2196F3' : '#E5E7EB',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                transition: 'transform 0.15s',
              }}>
                {stage.status === 'completed' && <Check size={14} color="#fff" strokeWidth={2.5} />}
                {stage.status === 'warning' && <AlertTriangle size={14} color="#fff" strokeWidth={2.5} />}
                {stage.status === 'active' && <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#fff' }} />}
                {stage.status === 'pending' && <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#9CA3AF' }} />}
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 12, fontWeight: 600, color: stage.status === 'pending' ? '#9CA3AF' : '#172033' }}>{stage.label}</div>
                <div style={{ fontSize: 11, color: stage.status === 'warning' ? '#D97706' : '#667085', marginTop: 1 }}>{stage.detail}</div>
              </div>
            </div>
            {i < stages.length - 1 && (
              <div style={{
                height: 2,
                width: 24,
                flexShrink: 0,
                background: stages[i + 1].status === 'pending' ? '#E5E7EB' : (stage.status === 'completed' ? '#16A34A' : '#2196F3'),
                marginBottom: 24,
                transition: 'background 0.3s',
              }} />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
