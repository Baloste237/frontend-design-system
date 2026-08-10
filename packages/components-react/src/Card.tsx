import React from 'react';
import styles from './Card.module.css';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string;
  footer?: React.ReactNode;
  hoverable?: boolean;
  children: React.ReactNode;
}

export const Card: React.FC<CardProps> = ({
  title,
  footer,
  hoverable = false,
  children,
  className,
  ...props
}) => {
  const cardClass = [
    styles.card,
    hoverable ? styles.hoverable : '',
    className || ''
  ].filter(Boolean).join(' ');

  return (
    <div className={cardClass} {...props}>
      {title && <div className={styles.header}>{title}</div>}
      <div className={styles.body}>{children}</div>
      {footer && <div className={styles.footer}>{footer}</div>}
    </div>
  );
};

export default Card;
