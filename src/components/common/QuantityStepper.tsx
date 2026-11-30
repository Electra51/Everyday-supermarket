import { Button, InputNumber } from 'antd';
import { Minus, Plus } from 'lucide-react';

import styles from './QuantityStepper.module.css';

interface QuantityStepperProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  disabled?: boolean;
  ariaLabel?: string;
}

export function QuantityStepper({
  value,
  onChange,
  min = 1,
  max = 99,
  disabled = false,
  ariaLabel = 'Quantity',
}: QuantityStepperProps) {
  return (
    <div className={styles.stepper}>
      <Button
        type="text"
        size="small"
        className={styles.button}
        icon={<Minus size={14} aria-hidden="true" />}
        aria-label="Decrease quantity"
        disabled={disabled || value <= min}
        onClick={() => onChange(Math.max(min, value - 1))}
      />
      <InputNumber
        className={styles.input}
        variant="borderless"
        controls={false}
        min={min}
        max={max}
        value={value}
        disabled={disabled}
        onChange={(next) => {
          if (typeof next === 'number') {
            onChange(next);
          }
        }}
        aria-label={ariaLabel}
      />
      <Button
        type="text"
        size="small"
        className={styles.button}
        icon={<Plus size={14} aria-hidden="true" />}
        aria-label="Increase quantity"
        disabled={disabled || value >= max}
        onClick={() => onChange(Math.min(max, value + 1))}
      />
    </div>
  );
}
