import { Button, Checkbox, Drawer, Form, Input } from 'antd';
import { CheckCircle2 } from 'lucide-react';
import { useState } from 'react';

import { LinkButton } from '@/components/common/LinkButton';

import styles from './CheckoutDrawer.module.css';

interface CheckoutFormValues {
  fullName: string;
  email: string;
  address: string;
}

interface CheckoutDrawerProps {
  open: boolean;
  onClose: () => void;
  onOrderPlaced: () => void;
}

export function CheckoutDrawer({
  open,
  onClose,
  onOrderPlaced,
}: CheckoutDrawerProps) {
  const [form] = Form.useForm<CheckoutFormValues>();
  const [isPlaced, setIsPlaced] = useState(false);
  const [customerEmail, setCustomerEmail] = useState('');

  function handleClose(): void {
    onClose();

    if (isPlaced) {
      setIsPlaced(false);
      setCustomerEmail('');
      form.resetFields();
    }
  }

  function handleFinish(values: CheckoutFormValues): void {
    // There is no order backend in this project. The confirmation is simulated
    // locally, and the cart is cleared through the store.
    setCustomerEmail(values.email);
    setIsPlaced(true);
    onOrderPlaced();
  }

  return (
    <Drawer
      open={open}
      onClose={handleClose}
      title={isPlaced ? 'Order confirmed' : 'Checkout'}
      size={440}
    >
      {isPlaced ? (
        <div className={styles.success}>
          <span className={styles.successIcon}>
            <CheckCircle2 size={30} aria-hidden="true" />
          </span>
          <h2 className={styles.successTitle}>Order placed</h2>
          <p className={styles.successText}>
            Thanks for shopping with us. This was a demo checkout, so no payment
            was taken and no order was sent anywhere.
          </p>
          {customerEmail && (
            <p className={styles.email}>
              A real store would confirm the order at {customerEmail}.
            </p>
          )}
          <div className={styles.successActions}>
            <LinkButton to="/products" type="primary" onClick={handleClose}>
              Continue shopping
            </LinkButton>
            <Button onClick={handleClose}>Close</Button>
          </div>
        </div>
      ) : (
        <Form
          form={form}
          layout="vertical"
          requiredMark={false}
          onFinish={handleFinish}
          aria-label="Demo checkout form"
        >
          <Form.Item
            label="Full name"
            name="fullName"
            rules={[{ required: true, message: 'Please enter your full name' }]}
          >
            <Input placeholder="Alex Morgan" autoComplete="name" />
          </Form.Item>

          <Form.Item
            label="Email"
            name="email"
            rules={[
              { required: true, message: 'Please enter your email' },
              { type: 'email', message: 'Please enter a valid email address' },
            ]}
          >
            <Input placeholder="alex@example.com" autoComplete="email" />
          </Form.Item>

          <Form.Item
            label="Delivery address"
            name="address"
            rules={[
              { required: true, message: 'Please enter a delivery address' },
            ]}
          >
            <Input.TextArea
              rows={3}
              placeholder="Street, city, postcode"
              autoComplete="street-address"
            />
          </Form.Item>

          <Form.Item>
            <Checkbox defaultChecked disabled>
              Cash on delivery
            </Checkbox>
          </Form.Item>

          <p className={styles.note}>
            This is a demo storefront — no payment is processed and the details
            above are not sent anywhere.
          </p>

          <Button type="primary" htmlType="submit" size="large" block>
            Place order
          </Button>
        </Form>
      )}
    </Drawer>
  );
}
