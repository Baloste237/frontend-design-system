import React from 'react';
import styles from './Spinner.module.css';

export interface SpinnerProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: 'sm' | 'md' | 'lg';
}

export const Spinner: React.FC<SpinnerProps> = ({
  size = 'md',
  className,
  ...props
}) => {
  const spinnerClass = [styles.spinner, styles[size], className || ''].filter(Boolean).join(' ');

  return <div className={spinnerClass} role="status" aria-label="Chargement..." {...props} />;
};

export default Spinner;
