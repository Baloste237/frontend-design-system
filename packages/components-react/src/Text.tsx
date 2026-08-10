import React from 'react';
import styles from './Text.module.css';

export interface TextProps extends React.HTMLAttributes<HTMLParagraphElement> {
  variant?: 'body' | 'body-small' | 'caption';
  as?: 'p' | 'span' | 'div';
  children: React.ReactNode;
}

export const Text: React.FC<TextProps> = ({
  variant = 'body',
  as = 'p',
  children,
  className,
  ...props
}) => {
  const Component = as;
  const variantClassMap = {
    'body': styles.body,
    'body-small': styles.bodySmall,
    'caption': styles.caption
  };
  const textClass = [styles.text, variantClassMap[variant], className || ''].filter(Boolean).join(' ');

  return (
    <Component className={textClass} {...props}>
      {children}
    </Component>
  );
};

export default Text;
