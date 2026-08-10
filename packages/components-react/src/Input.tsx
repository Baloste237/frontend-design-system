import React from 'react';
import styles from './Input.module.css';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input: React.FC<InputProps> = ({
  label,
  error,
  disabled,
  className,
  id,
  ...props
}) => {
  const inputId = id || (label ? `input-${label.toLowerCase().replace(/\s+/g, '-')}` : undefined);
  const inputClass = [
    styles.input,
    error ? styles.error : '',
    className || ''
  ].filter(Boolean).join(' ');

  return (
    <div className={styles.wrapper}>
      {label && <label htmlFor={inputId} className={styles.label}>{label}</label>}
      <input id={inputId} className={inputClass} disabled={disabled} {...props} />
      {error && <span className={styles.errorText}>{error}</span>}
    </div>
  );
};

export default Input;
