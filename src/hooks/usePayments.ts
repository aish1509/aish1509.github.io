import { useEffect, useRef, useState } from 'react';
import type { Payment } from '../data/payments';

const RETRY_DELAY_MS = 1100;

/** Holds a list of payments and pretends to retry the failed ones. */
export function usePayments(initialPayments: Payment[]) {
  const [payments, setPayments] = useState(initialPayments);
  const timers = useRef<number[]>([]);

  useEffect(() => {
    const pending = timers.current;
    return () => pending.forEach((timer) => window.clearTimeout(timer));
  }, []);

  function updatePayment(id: string, changes: Partial<Payment>) {
    setPayments((current) =>
      current.map((payment) => (payment.id === id ? { ...payment, ...changes } : payment)),
    );
  }

  function retry(id: string) {
    updatePayment(id, { status: 'retrying', note: 'Retrying…' });

    const timer = window.setTimeout(() => {
      updatePayment(id, { status: 'paid', note: 'Paid today' });
    }, RETRY_DELAY_MS);

    timers.current.push(timer);
  }

  function reset() {
    setPayments(initialPayments);
  }

  return { payments, retry, reset };
}
