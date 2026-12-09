import { useEffect, useState } from 'react';

export type JobStatus = 'PENDING' | 'IN_PROGRESS' | 'DELIVERED' | 'FAILED';

export interface RiderJob {
  id: string;
  orderNumber: string;
  customerName: string;
  phone: string;
  address: string;
  zone: string;
  itemsCount: number;
  paymentType: 'COD' | 'PREPAID';
  codAmount: number;
  status: JobStatus;
  failReason?: string;
}

interface RiderState {
  riderName: string;
  zone: string;
  onDuty: boolean;
  codHeldBase: number;
  jobs: RiderJob[];
}

const state: RiderState = {
  riderName: 'Mahesh Kumara',
  zone: 'Colombo 03–07',
  onDuty: true,
  codHeldBase: 38400,
  jobs: [
    {
      id: 'ord-10486',
      orderNumber: '#OF-10486',
      customerName: 'Shanika Mendis',
      phone: '077 312 8890',
      address: 'No. 21, Flower Road, Colombo 07',
      zone: 'Colombo 07',
      itemsCount: 2,
      paymentType: 'COD',
      codAmount: 2850,
      status: 'IN_PROGRESS',
    },
    {
      id: 'ord-10481',
      orderNumber: '#OF-10481',
      customerName: 'Dilani Fernando',
      phone: '071 884 2210',
      address: '14/A, Station Rd, Nugegoda',
      zone: 'Nugegoda',
      itemsCount: 2,
      paymentType: 'PREPAID',
      codAmount: 0,
      status: 'PENDING',
    },
    {
      id: 'ord-10490',
      orderNumber: '#OF-10490',
      customerName: 'Ajith Ranasinghe',
      phone: '077 654 2219',
      address: "88, Dickman's Rd, Colombo 05",
      zone: 'Colombo 05',
      itemsCount: 1,
      paymentType: 'COD',
      codAmount: 4200,
      status: 'PENDING',
    },
  ],
};

const listeners = new Set<() => void>();

function notify() {
  listeners.forEach((fn) => fn());
}

export function useRiderStore() {
  const [, setTick] = useState(0);

  useEffect(() => {
    const listener = () => setTick((t) => t + 1);
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  }, []);

  const codCollectedToday = state.jobs
    .filter((j) => j.status === 'DELIVERED' && j.paymentType === 'COD')
    .reduce((sum, j) => sum + j.codAmount, 0);

  return {
    ...state,
    codHeldTotal: state.codHeldBase + codCollectedToday,
    toggleOnDuty: () => {
      state.onDuty = !state.onDuty;
      notify();
    },
    markDelivered: (jobId: string) => {
      const job = state.jobs.find((j) => j.id === jobId);
      if (job) {
        job.status = 'DELIVERED';
        job.failReason = undefined;
        notify();
      }
    },
    markFailed: (jobId: string, reason: string) => {
      const job = state.jobs.find((j) => j.id === jobId);
      if (job) {
        job.status = 'FAILED';
        job.failReason = reason;
        notify();
      }
    },
  };
}
