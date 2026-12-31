export type PaymentStatus = 'paid' | 'failed' | 'retrying' | 'scheduled';

export interface Payment {
  id: string;
  name: string;
  amount: number;
  status: PaymentStatus;
  note: string;
}

// Made-up data for the demos on this site.
export const samplePayments: Payment[] = [
  { id: 'rent', name: 'Office rent', amount: 2400, status: 'failed', note: 'Failed: card expired' },
  { id: 'hosting', name: 'Cloud hosting', amount: 310, status: 'paid', note: 'Paid January 2' },
  { id: 'courier', name: 'Courier service', amount: 145.5, status: 'paid', note: 'Paid January 4' },
  {
    id: 'design',
    name: 'Design software',
    amount: 89,
    status: 'failed',
    note: 'Failed: bank declined it',
  },
  {
    id: 'insurance',
    name: 'Business insurance',
    amount: 520,
    status: 'scheduled',
    note: 'Due January 28',
  },
];

const currency = new Intl.NumberFormat('en-CA', { style: 'currency', currency: 'CAD' });

export function formatAmount(amount: number) {
  return currency.format(amount);
}
