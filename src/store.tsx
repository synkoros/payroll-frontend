import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { anomalies as seedAnomalies } from './data';
import type { Anomaly } from './types';

export interface DemoState {
  anomalies: Anomaly[];
  approved: boolean;
  bankPosted: boolean;
  cashPaidIds: string[];
}

const KEY = 'payroll_demo_state_v1';

function defaultState(): DemoState {
  return {
    anomalies: seedAnomalies.map(a => ({ ...a })),
    approved: false,
    bankPosted: false,
    cashPaidIds: [],
  };
}

function load(): DemoState {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return { ...defaultState(), ...JSON.parse(raw) };
  } catch {
    // corrupted storage -> fall back to defaults
  }
  return defaultState();
}

interface Store extends DemoState {
  setAnomalyStatus: (id: string, status: Anomaly['status']) => void;
  setApproved: (v: boolean) => void;
  setBankPosted: (v: boolean) => void;
  markCashPaid: (id: string) => void;
  resetDemo: () => void;
}

const Ctx = createContext<Store | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<DemoState>(load);

  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* quota/private mode */ }
  }, [state]);

  const value = useMemo<Store>(() => ({
    ...state,
    setAnomalyStatus: (id, status) =>
      setState(s => ({ ...s, anomalies: s.anomalies.map(a => a.id === id ? { ...a, status } : a) })),
    setApproved: v => setState(s => ({ ...s, approved: v })),
    setBankPosted: v => setState(s => ({ ...s, bankPosted: v })),
    markCashPaid: id => setState(s => ({
      ...s,
      cashPaidIds: s.cashPaidIds.includes(id) ? s.cashPaidIds : [...s.cashPaidIds, id],
    })),
    resetDemo: () => {
      try { localStorage.removeItem(KEY); } catch { /* ignore */ }
      setState(defaultState());
    },
  }), [state]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useStore(): Store {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useStore must be used within <StoreProvider>');
  return ctx;
}
