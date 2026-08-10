import React from 'react';
import styles from './Rating.module.css';

export interface RatingProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'primary';
  children?: React.ReactNode;
}

export const Rating: React.FC<RatingProps> = ({
  variant = 'default',
  children,
  className,
  ...props
}) => {
  const classNames = [
    styles.container,
    styles[variant],
    className || ''
  ].filter(Boolean).join(' ');

  return (
    <div className={classNames} {...props}>
      {children || 'Rating Component'}
    </div>
  );
};

export default Rating;
