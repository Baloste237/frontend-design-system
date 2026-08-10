import React from 'react';
import styles from './Avatar.module.css';

export interface AvatarProps extends React.HTMLAttributes<HTMLDivElement> {
  src?: string;
  alt?: string;
  name?: string;
  size?: 'sm' | 'md' | 'lg';
  status?: 'online' | 'offline' | 'busy' | 'away';
}

export const Avatar: React.FC<AvatarProps> = ({
  src,
  alt = 'Avatar',
  name,
  size = 'md',
  status,
  className,
  ...props
}) => {
  const initials = name
    ? name
        .split(' ')
        .map((part) => part[0])
        .join('')
        .toUpperCase()
        .slice(0, 2)
    : '?';

  const wrapperClass = [
    styles.wrapper,
    styles[size],
    className || ''
  ].filter(Boolean).join(' ');

  return (
    <div className={wrapperClass} {...props}>
      {src ? (
        <img src={src} alt={alt} className={styles.avatarImg} />
      ) : (
        <span className={styles.initials}>{initials}</span>
      )}
      {status && (
        <span
          className={`${styles.statusBadge} ${styles[status]}`}
          title={`Statut: ${status}`}
          aria-label={`Statut: ${status}`}
        />
      )}
    </div>
  );
};

export default Avatar;
