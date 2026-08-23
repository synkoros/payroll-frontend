import type { Employee, Anomaly, AuditEntry } from './types';

const handcrafted: Employee[] = [
  { id: 'EMP-1024', name: 'Ram Sharma', department: 'Engineering', position: 'Senior Engineer', basic: 35000, housing: 4000, transport: 2000, other_allowance: 2000, overtime: 3201, overtime_hours: 16.5, gross: 46201, ssf: 1750, tax: 2870, other_deduction: 0, total_deductions: 4620, net: 41581, status: 'anomaly', payment_method: 'bank', bank_name: 'Nabil Bank', bank_account: '0011234567890', payment_status: 'pending', attendance: { present: 26, absent: 1, leave: 2, late: 3, ot_hours: 16.5 } },
  { id: 'EMP-1025', name: 'Sita KC', department: 'HR', position: 'HR Manager', basic: 42000, housing: 5000, transport: 2000, other_allowance: 1500, overtime: 0, overtime_hours: 0, gross: 50500, ssf: 2100, tax: 3850, other_deduction: 500, total_deductions: 6450, net: 44050, status: 'anomaly', payment_method: 'bank', bank_name: 'NMB Bank', bank_account: '', payment_status: 'pending', attendance: { present: 24, absent: 3, leave: 2, late: 1, ot_hours: 0 } },
  { id: 'EMP-1026', name: 'Hari Thapa', department: 'Finance', position: 'Finance Officer', basic: 38000, housing: 4500, transport: 0, other_allowance: 1000, overtime: 1200, overtime_hours: 8, gross: 44700, ssf: 1900, tax: 2960, other_deduction: 0, total_deductions: 4860, net: 39840, status: 'anomaly', payment_method: 'bank', bank_name: 'Global IME', bank_account: '0021345678901', payment_status: 'pending', attendance: { present: 27, absent: 0, leave: 2, late: 0, ot_hours: 8 } },
  { id: 'EMP-1027', name: 'Maya Rai', department: 'Sales', position: 'Sales Manager', basic: 40000, housing: 5000, transport: 2000, other_allowance: 5000, overtime: 0, overtime_hours: 0, gross: 61500, ssf: 2000, tax: 5200, other_deduction: 0, total_deductions: 7200, net: 54300, status: 'anomaly', payment_method: 'bank', bank_name: 'Nabil Bank', bank_account: '0013456789012', payment_status: 'pending', attendance: { present: 28, absent: 0, leave: 1, late: 0, ot_hours: 0 } },
  { id: 'EMP-1028', name: 'Bikash Adhikari', department: 'Engineering', position: 'Lead Developer', basic: 65000, housing: 8000, transport: 3000, other_allowance: 4000, overtime: 0, overtime_hours: 0, gross: 80000, ssf: 3250, tax: 8500, other_deduction: 0, total_deductions: 11750, net: 68250, status: 'approved', payment_method: 'bank', bank_name: 'Nabil Bank', bank_account: '0014567890123', payment_status: 'pending', attendance: { present: 27, absent: 0, leave: 2, late: 0, ot_hours: 0 } },
  { id: 'EMP-1029', name: 'Anita Gurung', department: 'Marketing', position: 'Marketing Lead', basic: 45000, housing: 5500, transport: 2000, other_allowance: 2500, overtime: 2100, overtime_hours: 12, gross: 57100, ssf: 2250, tax: 4800, other_deduction: 0, total_deductions: 7050, net: 50050, status: 'approved', payment_method: 'bank', bank_name: 'Sunrise Bank', bank_account: '0015678901234', payment_status: 'paid', attendance: { present: 26, absent: 0, leave: 3, late: 2, ot_hours: 12 } },
  { id: 'EMP-1030', name: 'Rajesh Poudel', department: 'Operations', position: 'Ops Manager', basic: 55000, housing: 6500, transport: 2500, other_allowance: 3000, overtime: 0, overtime_hours: 0, gross: 67000, ssf: 2750, tax: 6800, other_deduction: 200, total_deductions: 9750, net: 57250, status: 'paid', payment_method: 'bank', bank_name: 'Global IME', bank_account: '0016789012345', payment_status: 'paid', attendance: { present: 28, absent: 0, leave: 1, late: 0, ot_hours: 0 } },
  { id: 'EMP-1031', name: 'Sunita Maharjan', department: 'Admin', position: 'Office Admin', basic: 28000, housing: 3000, transport: 1500, other_allowance: 500, overtime: 800, overtime_hours: 5.5, gross: 33800, ssf: 1400, tax: 1950, other_deduction: 0, total_deductions: 3350, net: 30450, status: 'paid', payment_method: 'cash', payment_status: 'paid', attendance: { present: 27, absent: 1, leave: 1, late: 1, ot_hours: 5.5 } },
  { id: 'EMP-1032', name: 'Deepak Karki', department: 'IT', position: 'IT Support', basic: 30000, housing: 3500, transport: 1500, other_allowance: 1000, overtime: 1500, overtime_hours: 10, gross: 37500, ssf: 1500, tax: 2200, other_deduction: 0, total_deductions: 3700, net: 33800, status: 'calculated', payment_method: 'bank', bank_name: 'NMB Bank', bank_account: '0017890123456', payment_status: 'pending', attendance: { present: 26, absent: 1, leave: 2, late: 4, ot_hours: 10 } },
  { id: 'EMP-1033', name: 'Priya Shrestha', department: 'Legal', position: 'Legal Counsel', basic: 70000, housing: 8500, transport: 3000, other_allowance: 3500, overtime: 0, overtime_hours: 0, gross: 85000, ssf: 3500, tax: 9500, other_deduction: 0, total_deductions: 13000, net: 72000, status: 'approved', payment_method: 'cheque', payment_status: 'pending', attendance: { present: 27, absent: 0, leave: 2, late: 0, ot_hours: 0 } },
  { id: 'EMP-1034', name: 'Mohan Basnet', department: 'Sales', position: 'Sales Rep', basic: 32000, housing: 3500, transport: 1500, other_allowance: 4000, overtime: 2800, overtime_hours: 18, gross: 43800, ssf: 1600, tax: 2700, other_deduction: 0, total_deductions: 4300, net: 39500, status: 'paid', payment_method: 'bank', bank_name: 'Nabil Bank', bank_account: '0018901234567', payment_status: 'paid', attendance: { present: 27, absent: 0, leave: 2, late: 1, ot_hours: 18 } },
  { id: 'EMP-1035', name: 'Kamala Tamang', department: 'HR', position: 'HR Officer', basic: 35000, housing: 4000, transport: 2000, other_allowance: 1000, overtime: 0, overtime_hours: 0, gross: 42000, ssf: 1750, tax: 2600, other_deduction: 0, total_deductions: 4350, net: 37650, status: 'approved', payment_method: 'bank', bank_name: 'Kumari Bank', bank_account: '0019012345678', payment_status: 'pending', attendance: { present: 28, absent: 0, leave: 1, late: 0, ot_hours: 0 } },
];

/* ─── Generated workforce (deterministic) ───────────────────────────────
 * Extends the handcrafted sample to a realistic-size demo table.
 * Same seed -> identical employees on every load/build. */
function mulberry32(seed: number) {
  return () => {
    seed |= 0; seed = (seed + 0x6D2B79F5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const FIRST_NAMES = ['Ram', 'Sita', 'Hari', 'Gita', 'Bikash', 'Anita', 'Rajesh', 'Sunita', 'Deepak', 'Priya', 'Mohan', 'Kamala', 'Nabin', 'Sarita', 'Bimal', 'Ramesh', 'Laxmi', 'Kiran', 'Sushila', 'Ashish', 'Mina', 'Prakash', 'Ganga', 'Dipesh', 'Rita', 'Sanjay', 'Kabita', 'Niraj', 'Sabina', 'Umesh'];
const LAST_NAMES = ['Sharma', 'KC', 'Thapa', 'Rai', 'Gurung', 'Poudel', 'Maharjan', 'Karki', 'Shrestha', 'Tamang', 'Basnet', 'Adhikari', 'Bhattarai', 'Sapkota', 'Neupane', 'Acharya', 'Dahal', 'Joshi', 'Bohora', 'Lama'];
const DEPARTMENTS = ['Engineering', 'Sales', 'Finance', 'HR', 'Marketing', 'Operations', 'IT', 'Admin', 'Legal'];
const ROLE_BY_DEPT: Record<string, string[]> = {
  Engineering: ['Engineer', 'Senior Engineer', 'Lead Developer', 'QA Engineer'],
  Sales: ['Sales Rep', 'Sales Manager', 'Account Executive'],
  Finance: ['Finance Officer', 'Accountant', 'Finance Manager'],
  HR: ['HR Officer', 'HR Manager', 'Recruiter'],
  Marketing: ['Marketing Lead', 'Content Writer', 'SEO Specialist'],
  Operations: ['Ops Manager', 'Logistics Coordinator', 'Warehouse Supervisor'],
  IT: ['IT Support', 'System Administrator', 'Network Engineer'],
  Admin: ['Office Admin', 'Receptionist', 'Facility Officer'],
  Legal: ['Legal Counsel', 'Compliance Officer'],
};
const BANKS = ['Nabil Bank', 'NMB Bank', 'Global IME', 'Sunrise Bank', 'Kumari Bank', 'Himalayan Bank'];

function generateEmployees(count: number): Employee[] {
  const rng = mulberry32(2083);
  const out: Employee[] = [];
  const usedNames = new Set<string>();

  for (let i = 0; i < count; i++) {
    let name = '';
    do {
      name = `${FIRST_NAMES[Math.floor(rng() * FIRST_NAMES.length)]} ${LAST_NAMES[Math.floor(rng() * LAST_NAMES.length)]}`;
    } while (usedNames.has(name));
    usedNames.add(name);

    const department = DEPARTMENTS[Math.floor(rng() * DEPARTMENTS.length)];
    const roles = ROLE_BY_DEPT[department];
    const position = roles[Math.floor(rng() * roles.length)];
    const basic = (28000 + Math.floor(rng() * 15) * 3000); // 28k–70k
    const housing = Math.round(basic * 0.11 / 100) * 100;
    const transport = [1500, 2000, 2500, 3000][Math.floor(rng() * 4)];
    const otherAllowance = [0, 1000, 1500, 2000, 2500, 4000][Math.floor(rng() * 6)];
    const hasOT = rng() < 0.45;
    const overtimeHours = hasOT ? Math.round((4 + rng() * 14) * 2) / 2 : 0;
    const otRate = Math.max(150, Math.round(basic / 26 / 8));
    const overtime = overtimeHours > 0 ? otRate * overtimeHours : 0;

    const gross = basic + housing + transport + otherAllowance + overtime;
    const ssf = Math.round(basic * 0.11 / 10) * 10;
    const tax = Math.round(gross * (0.06 + rng() * 0.05) / 10) * 10;
    const otherDeduction = rng() < 0.12 ? [100, 200, 500][Math.floor(rng() * 3)] : 0;
    const totalDeductions = ssf + tax + otherDeduction;

    const roll = rng();
    const status: Employee['status'] = roll < 0.55 ? 'approved' : roll < 0.75 ? 'calculated' : roll < 0.9 ? 'paid' : roll < 0.96 ? 'pending' : 'anomaly';
    const methodRoll = rng();
    const paymentMethod: Employee['payment_method'] = methodRoll < 0.78 ? 'bank' : methodRoll < 0.9 ? 'cash' : 'cheque';
    const bankName = paymentMethod === 'bank' ? BANKS[Math.floor(rng() * BANKS.length)] : undefined;
    const bankAccount = paymentMethod === 'bank' && rng() < 0.85
      ? String(Math.floor(rng() * 2e12)).padStart(13, '0')
      : '';

    const absent = Math.floor(rng() * 3);
    const leave = Math.floor(rng() * 3);
    out.push({
      id: `EMP-${1036 + i}`,
      name,
      department,
      position,
      basic,
      housing,
      transport,
      other_allowance: otherAllowance,
      overtime,
      overtime_hours: overtimeHours,
      gross,
      ssf,
      tax,
      other_deduction: otherDeduction,
      total_deductions: totalDeductions,
      net: gross - totalDeductions,
      status,
      payment_method: paymentMethod,
      bank_name: bankName,
      bank_account: bankAccount,
      payment_status: status === 'paid' ? 'paid' : 'pending',
      attendance: {
        present: Math.max(22, 27 - absent - leave),
        absent,
        leave,
        late: Math.floor(rng() * 4),
        ot_hours: overtimeHours,
      },
    });
  }
  return out;
}

export const employees: Employee[] = [...handcrafted, ...generateEmployees(40)];

export const anomalies: Anomaly[] = [
  {
    id: 'ANO-001', level: 'critical', category: 'ot', employee_id: 'EMP-1024', employee_name: 'Ram Sharma', department: 'Engineering',
    title: 'OT Hours Miscalculation', description: 'Overtime hours from attendance do not match payroll calculation.',
    expected_value: 16.5, actual_value: 12, expected_label: '16.5 hours × NPR 194/hr = NPR 3,201', actual_label: '12 hours × NPR 194/hr = NPR 2,328',
    difference: 873, status: 'open'
  },
  {
    id: 'ANO-002', level: 'critical', category: 'attendance', employee_id: 'EMP-1025', employee_name: 'Sita KC', department: 'HR',
    title: 'Attendance Mismatch', description: 'Attendance system records 26 working days but payroll calculated only 24 days.',
    expected_value: 26, actual_value: 24, expected_label: '26 working days', actual_label: '24 working days',
    difference: 2, status: 'open'
  },
  {
    id: 'ANO-003', level: 'critical', category: 'missing', employee_id: 'EMP-1026', employee_name: 'Hari Thapa', department: 'Finance',
    title: 'Missing Salary Component', description: 'Transport Allowance is configured in salary structure but calculated as NPR 0.',
    expected_value: 2000, actual_value: 0, expected_label: 'Transport Allowance: NPR 2,000', actual_label: 'Transport Allowance: NPR 0',
    difference: 2000, status: 'open'
  },
  {
    id: 'ANO-004', level: 'warning', category: 'unusual', employee_id: 'EMP-1027', employee_name: 'Maya Rai', department: 'Sales',
    title: 'Unusual Salary Increase', description: 'Net salary increased by 46.4% compared to previous month.',
    expected_value: 42000, actual_value: 61500, expected_label: 'Previous Net: NPR 42,000', actual_label: 'Current Net: NPR 61,500',
    difference: 19500, status: 'open'
  },
  {
    id: 'ANO-005', level: 'warning', category: 'tax', employee_id: 'EMP-1028', employee_name: 'Bikash Adhikari', department: 'Engineering',
    title: 'Tax Slab Boundary', description: 'Gross salary is at the boundary of a tax slab. Verify correct slab is applied.',
    status: 'open'
  },
  {
    id: 'ANO-006', level: 'warning', category: 'deduction', employee_id: 'EMP-1029', employee_name: 'Anita Gurung', department: 'Marketing',
    title: 'SSF Calculation Difference', description: 'SSF contribution is 0.3% lower than expected based on gross salary.',
    expected_value: 2285, actual_value: 2250, expected_label: 'Expected SSF: NPR 2,285', actual_label: 'Calculated SSF: NPR 2,250',
    difference: 35, status: 'open'
  },
  {
    id: 'ANO-007', level: 'warning', category: 'attendance', employee_id: 'EMP-1032', employee_name: 'Deepak Karki', department: 'IT',
    title: 'Late Deduction Not Applied', description: 'Employee has 4 late instances. Late penalty deduction may not have been applied.',
    status: 'open'
  },
  {
    id: 'ANO-008', level: 'review', category: 'ot', employee_id: 'EMP-1034', employee_name: 'Mohan Basnet', department: 'Sales',
    title: 'High OT Hours', description: 'Employee logged 18 OT hours which exceeds the monthly average of 8 hours. Please verify.',
    expected_value: 8, actual_value: 18, expected_label: 'Avg monthly OT: 8 hrs', actual_label: 'This month OT: 18 hrs',
    status: 'open'
  },
  {
    id: 'ANO-009', level: 'review', category: 'salary', employee_id: 'EMP-1035', employee_name: 'Kamala Tamang', department: 'HR',
    title: 'Salary Structure Not Updated', description: 'Employee salary structure was updated on Shrawan 5 but effective date is Bhadra 1. Verify period.',
    status: 'open'
  },
];

export const auditTrail: AuditEntry[] = [
  { id: 'AUD-001', timestamp: '2083/04/15 21:14', action: 'Payroll Recalculated', user: 'Rajan Shrestha', role: 'HR Admin', employee_name: 'Ram Sharma', details: 'Attendance corrected. OT hours updated from 12 to 16.5.', type: 'correction' },
  { id: 'AUD-002', timestamp: '2083/04/15 20:48', action: 'Anomaly Resolved', user: 'Rajan Shrestha', role: 'Payroll Officer', employee_name: 'Ram Sharma', details: 'OT hours corrected: 12 → 16.5. Difference: NPR 873.', type: 'correction' },
  { id: 'AUD-003', timestamp: '2083/04/15 20:20', action: 'Payroll Approved', user: 'Anil Pradhan', role: 'Finance Manager', details: 'Shrawan 2083 payroll approved. 472 employees. Total: NPR 18,42,500.', type: 'approval' },
  { id: 'AUD-004', timestamp: '2083/04/15 18:45', action: 'Payroll Reviewed', user: 'Puja Karmacharya', role: 'HR Manager', details: 'Review completed. 14 anomalies flagged for attention.', type: 'approval' },
  { id: 'AUD-005', timestamp: '2083/04/15 16:30', action: 'Salary Calculated', user: 'System', role: 'Automated', details: '486 employees calculated. 14 anomalies detected.', type: 'calculation' },
  { id: 'AUD-006', timestamp: '2083/04/15 15:00', action: 'Attendance Locked', user: 'Rajan Shrestha', role: 'HR Admin', details: 'Attendance locked for Shrawan 2083. 486 employees.', type: 'system' },
  { id: 'AUD-007', timestamp: '2083/04/14 09:00', action: 'Payroll Initiated', user: 'Puja Karmacharya', role: 'HR Manager', details: 'Payroll run started for Shrawan 2083.', type: 'system' },
  { id: 'AUD-008', timestamp: '2083/04/16 10:30', action: 'Bank File Generated', user: 'Rajan Shrestha', role: 'Payroll Officer', details: 'Bank payment file generated for 472 employees. Amount: NPR 15,42,500.', type: 'payment' },
  { id: 'AUD-009', timestamp: '2083/04/16 11:00', action: 'Bank Payment Posted', user: 'Anil Pradhan', role: 'Finance Manager', details: 'Bank posting submitted to Nabil Bank. Reference: NABIL-2083-1045.', type: 'payment' },
  { id: 'AUD-010', timestamp: '2083/04/16 14:00', action: 'Cash Payment Marked', user: 'Rajan Shrestha', role: 'HR Admin', employee_name: 'Sunita Maharjan', details: 'Cash payment of NPR 30,450 marked as paid. Received by: Sunita Maharjan.', type: 'payment' },
];

export const departmentPayroll = [
  { department: 'Engineering', amount: 520000, employees: 45 },
  { department: 'Sales', amount: 380000, employees: 62 },
  { department: 'Finance', amount: 290000, employees: 28 },
  { department: 'HR', amount: 210000, employees: 22 },
  { department: 'Marketing', amount: 185000, employees: 18 },
  { department: 'Operations', amount: 320000, employees: 40 },
  { department: 'IT', amount: 275000, employees: 30 },
  { department: 'Admin', amount: 145000, employees: 20 },
  { department: 'Legal', amount: 195000, employees: 12 },
  { department: 'Other', amount: 162500, employees: 209 },
];

export const payrollTrend = [
  { month: 'Poush', gross: 1680000, net: 1520000 },
  { month: 'Magh', gross: 1710000, net: 1548000 },
  { month: 'Falgun', gross: 1695000, net: 1535000 },
  { month: 'Chaitra', gross: 1725000, net: 1561000 },
  { month: 'Baisakh', gross: 1750000, net: 1578000 },
  { month: 'Jestha', gross: 1785000, net: 1605000 },
  { month: 'Shrawan', gross: 1842500, net: 1690000 },
];

export const overtimeTrend = [
  { month: 'Poush', amount: 82000 },
  { month: 'Magh', amount: 91000 },
  { month: 'Falgun', amount: 78000 },
  { month: 'Chaitra', amount: 88000 },
  { month: 'Baisakh', amount: 95000 },
  { month: 'Jestha', amount: 102000 },
  { month: 'Shrawan', amount: 118000 },
];
