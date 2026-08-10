import React, { useState } from 'react';
import styles from './Alert.module.css';

export interface AlertProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'info' | 'success' | 'warning' | 'danger';
  dismissible?: boolean;
  onDismiss?: () => void;
  children: React.ReactNode;
}

export const Alert: React.FC<AlertProps> = ({
  variant = 'info',
  dismissible = false,
  onDismiss,
  children,
  className,
  ...props
}) => {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  const handleDismiss = () => {
    setVisible(false);
    if (onDismiss) onDismiss();
  };

  const alertClass = [styles.alert, styles[variant], className || ''].filter(Boolean).join(' ');

  return (
    <div className={alertClass} role="alert" {...props}>
      <div>{children}</div>
      {dismissible && (
        <button
          type="button"
          className={styles.closeButton}
          onClick={handleDismiss}
          aria-label="Fermer"
        >
          &times;
        </button>
      )}
    </div>
  );
};

export default Alert;
