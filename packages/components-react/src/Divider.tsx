import React from 'react';
import styles from './Divider.module.css';

export interface DividerProps extends React.HTMLAttributes<HTMLHeadingElement> {
  orientation?: 'horizontal' | 'vertical';
}

export const Divider: React.FC<DividerProps> = ({
  orientation = 'horizontal',
  className,
  ...props
}) => {
  const dividerClass = [styles.divider, styles[orientation], className || ''].filter(Boolean).join(' ');

  return <div className={dividerClass} role="separator" {...props} />;
};

export default Divider;
