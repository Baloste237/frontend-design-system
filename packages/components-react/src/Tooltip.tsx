import React, { useState } from 'react';
import styles from './Tooltip.module.css';

export interface TooltipProps {
  content: string;
  position?: 'top' | 'bottom' | 'left' | 'right';
  children: React.ReactNode;
}

export const Tooltip: React.FC<TooltipProps> = ({
  content,
  position = 'top',
  children
}) => {
  const [visible, setVisible] = useState(false);

  const tooltipClass = [
    styles.tooltip,
    styles[position],
    visible ? styles.visible : ''
  ].filter(Boolean).join(' ');

  return (
    <div
      className={styles.wrapper}
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
    >
      {children}
      <div className={tooltipClass} role="tooltip">
        {content}
      </div>
    </div>
  );
};

export default Tooltip;
