export type Page =
  | 'overview'
  | 'payroll-runs'
  | 'salary-calculation'
  | 'anomalies'
  | 'review-approval'
  | 'payments'
  | 'reports'
  | 'audit-trail';

export type EmployeeStatus = 'calculated' | 'approved' | 'paid' | 'anomaly' | 'pending';
export type AnomalyLevel = 'critical' | 'warning' | 'review';
export type PaymentMethod = 'bank' | 'cash' | 'cheque';
export type PaymentStatus = 'paid' | 'pending' | 'failed' | 'processing';

export interface Employee {
  id: string;
  name: string;
  department: string;
  position: string;
  basic: number;
  housing: number;
  transport: number;
  other_allowance: number;
  overtime: number;
  overtime_hours: number;
  gross: number;
  ssf: number;
  tax: number;
  other_deduction: number;
  total_deductions: number;
  net: number;
  status: EmployeeStatus;
  payment_method: PaymentMethod;
  bank_name?: string;
  bank_account?: string;
  payment_status: PaymentStatus;
  attendance: {
    present: number;
    absent: number;
    leave: number;
    late: number;
    ot_hours: number;
  };
}

export interface Anomaly {
  id: string;
  level: AnomalyLevel;
  category: 'ot' | 'attendance' | 'salary' | 'tax' | 'deduction' | 'missing' | 'unusual';
  employee_id: string;
  employee_name: string;
  department: string;
  title: string;
  description: string;
  expected_value?: number;
  actual_value?: number;
  expected_label?: string;
  actual_label?: string;
  difference?: number;
  status: 'open' | 'resolved' | 'ignored';
}

export interface AuditEntry {
  id: string;
  timestamp: string;
  action: string;
  user: string;
  role: string;
  employee_name?: string;
  details: string;
  type: 'calculation' | 'approval' | 'payment' | 'correction' | 'system';
}
