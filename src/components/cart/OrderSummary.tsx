import { Button, Popconfirm } from 'antd';

import { LinkButton } from '@/components/common/LinkButton';
import type { CartTotals } from '@/types';
import { formatCurrency } from '@/utils/format';

import styles from './OrderSummary.module.css';

interface OrderSummaryProps {
  totals: CartTotals;
  onCheckout: () => void;
  onClear: () => void;
}

export function OrderSummary({ totals, onCheckout, onClear }: OrderSummaryProps) {
  return (
    <aside className={styles.summary} aria-label="Order summary">
      <h2 className={styles.title}>Order summary</h2>

      <dl className={styles.rows}>
        <div className={styles.row}>
          <dt>Subtotal</dt>
          <dd>{formatCurrency(totals.subtotal)}</dd>
        </div>
        {totals.savings > 0 && (
          <div className={styles.row}>
            <dt>Savings</dt>
            <dd className={styles.savings}>−{formatCurrency(totals.savings)}</dd>
          </div>
        )}
        <div className={styles.row}>
          <dt>Delivery</dt>
          <dd className={styles.muted}>Calculated at checkout</dd>
        </div>
      </dl>

      <div className={styles.totalRow}>
        <span>Total</span>
        <strong>{formatCurrency(totals.total)}</strong>
      </div>

      <Button
        type="primary"
        size="large"
        block
        className={styles.checkout}
        onClick={onCheckout}
      >
        Proceed to checkout
      </Button>

      <p className={styles.note}>
        Demo checkout — cash on delivery only. No payment is processed.
      </p>

      <LinkButton to="/products" block type="text" className={styles.continue}>
        Continue shopping
      </LinkButton>

      <div className={styles.clear}>
        <Popconfirm
          title="Clear your cart?"
          description="This removes every item from your local cart."
          okText="Clear cart"
          cancelText="Keep items"
          okButtonProps={{ danger: true }}
          onConfirm={onClear}
        >
          <Button type="text" danger size="small">
            Clear cart
          </Button>
        </Popconfirm>
      </div>
    </aside>
  );
}
