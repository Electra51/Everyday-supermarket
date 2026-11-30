import { Button } from 'antd';
import type { ButtonProps } from 'antd';
import { useNavigate } from 'react-router-dom';

export interface LinkButtonProps extends Omit<ButtonProps, 'href'> {
  to: string;
}

/**
 * An Ant Design button that performs client-side navigation. Using a button
 * (rather than a button nested inside an anchor) keeps the markup valid and the
 * accessible role unambiguous for action-style links.
 */
export function LinkButton({ to, onClick, ...props }: LinkButtonProps) {
  const navigate = useNavigate();

  return (
    <Button
      {...props}
      onClick={(event) => {
        onClick?.(event);

        if (!event.defaultPrevented) {
          navigate(to);
        }
      }}
    />
  );
}
