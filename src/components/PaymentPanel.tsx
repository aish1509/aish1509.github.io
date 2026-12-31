import { formatAmount, samplePayments } from '../data/payments';
import { usePayments } from '../hooks/usePayments';
import styles from './PaymentPanel.module.css';

const panelPayments = samplePayments.filter((payment) =>
  ['hosting', 'courier', 'rent'].includes(payment.id),
);

const buttonLabels = {
  failed: 'Retry with the new card',
  retrying: 'Retrying…',
  paid: 'Start again',
  scheduled: 'Pay now',
};

export function PaymentPanel() {
  const { payments, retry, reset } = usePayments(panelPayments);
  const rent = payments.find((payment) => payment.id === 'rent');

  if (!rent) return null;

  const otherPayments = payments.filter((payment) => payment.id !== 'rent');

  function handleClick() {
    if (rent?.status === 'failed') retry(rent.id);
    if (rent?.status === 'paid') reset();
  }

  return (
    <div>
      <div className={styles.panel}>
        <h3>January payments</h3>
        <ul className={styles.list}>
          {[...otherPayments, rent].map((payment) => (
            <li key={payment.id} className={styles.row}>
              <div>
                <strong>{payment.name}</strong>
                <span className={`${styles.note} status-${payment.status}`}>{payment.note}</span>
              </div>
              <strong className="amount">{formatAmount(payment.amount)}</strong>
            </li>
          ))}
        </ul>
        <button
          type="button"
          className={`button ${styles.action}`}
          data-status={rent.status}
          aria-disabled={rent.status === 'retrying'}
          onClick={handleClick}
        >
          {buttonLabels[rent.status]}
        </button>
        <p role="status" className="visually-hidden">
          {rent.status !== 'failed' && `${rent.name}: ${rent.note}`}
        </p>
      </div>
      <p className={styles.hint}>Try it: retry the failed payment. It uses sample data.</p>
    </div>
  );
}
