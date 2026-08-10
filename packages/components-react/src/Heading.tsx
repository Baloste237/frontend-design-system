import React from 'react';
import styles from './Heading.module.css';

export interface HeadingProps extends React.HTMLAttributes<HTMLHeadingElement> {
  level?: 1 | 2 | 3;
  children: React.ReactNode;
}

export const Heading: React.FC<HeadingProps> = ({
  level = 1,
  children,
  className,
  ...props
}) => {
  const Tag = `h${level}` as 'h1' | 'h2' | 'h3';
  const headingClass = [styles.heading, styles[`h${level}`], className || ''].filter(Boolean).join(' ');

  return (
    <Tag className={headingClass} {...props}>
      {children}
    </Tag>
  );
};

export default Heading;
