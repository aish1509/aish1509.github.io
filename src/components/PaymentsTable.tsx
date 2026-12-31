import { useRef, useState } from 'react';
import { formatAmount, samplePayments } from '../data/payments';
import type { Payment } from '../data/payments';
import { usePayments } from '../hooks/usePayments';
import styles from './PaymentsTable.module.css';

const filters = ['All', 'Failed', 'Scheduled', 'Paid'] as const;
type Filter = (typeof filters)[number];

function matchesFilter(payment: Payment, filter: Filter) {
  switch (filter) {
    case 'All':
      return true;
    case 'Failed':
      // Keep a payment in view while it is being retried.
      return payment.status === 'failed' || payment.status === 'retrying';
    case 'Scheduled':
      return payment.status === 'scheduled';
    case 'Paid':
      return payment.status === 'paid';
  }
}

export function PaymentsTable() {
  const { payments, retry } = usePayments(samplePayments);
  const [filter, setFilter] = useState<Filter>('All');
  const [lastRetriedId, setLastRetriedId] = useState<string>();
  const headingRef = useRef<HTMLHeadingElement>(null);

  const visiblePayments = payments.filter((payment) => matchesFilter(payment, filter));
  const lastRetried = payments.find((payment) => payment.id === lastRetriedId);

  function handleRetry(id: string) {
    retry(id);
    setLastRetriedId(id);
    // The button is about to disappear, so move focus somewhere that stays.
    headingRef.current?.focus();
  }

  return (
    <div className={styles.card}>
      <div className={styles.toolbar}>
        <h2 id="payments-heading" ref={headingRef} tabIndex={-1}>
          January payments
        </h2>
        <div className={styles.filters} role="group" aria-label="Filter payments">
          {filters.map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={name === filter}
              onClick={() => setFilter(name)}
            >
              {name}
            </button>
          ))}
        </div>
      </div>

      <div
        className={styles.scroller}
        role="region"
        aria-labelledby="payments-heading"
        tabIndex={0}
      >
        <table className={styles.table}>
          <thead>
            <tr>
              <th scope="col">Payment</th>
              <th scope="col">Status</th>
              <th scope="col">Amount</th>
              <th scope="col">Action</th>
            </tr>
          </thead>
          <tbody>
            {visiblePayments.map((payment) => (
              <tr key={payment.id}>
                <th scope="row">{payment.name}</th>
                <td className={`status-${payment.status}`}>{payment.note}</td>
                <td className="amount">{formatAmount(payment.amount)}</td>
                <td>
                  {payment.status === 'failed' && (
                    <button
                      type="button"
                      className={styles.retry}
                      aria-label={`Retry ${payment.name}`}
                      onClick={() => handleRetry(payment.id)}
                    >
                      Retry
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {visiblePayments.length === 0 && (
          <p className={styles.empty}>Nothing has failed. New problems will show up here.</p>
        )}
      </div>

      <p role="status" className="visually-hidden">
        {lastRetried && `${lastRetried.name}: ${lastRetried.note}`}
      </p>
    </div>
  );
}
