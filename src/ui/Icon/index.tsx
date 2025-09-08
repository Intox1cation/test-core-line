'use client';

import clsx from 'clsx';
import styles from './styles.module.scss';

interface ComponentProps {
  size?: number | string;
  color?: string;
  className?: string;
  children: React.ReactNode;
}

export const Icon = ({
  size = 24,
  color = '#000',
  className,
  children,
}: ComponentProps) => {
  const style: React.CSSProperties = {
    width: typeof size === 'number' ? `${size}px` : size,
    height: typeof size === 'number' ? `${size}px` : size,
    color: color,
    fill: color,
  };

  return (
    <div className={clsx(styles.icon, className)} style={style}>
      {children}
    </div>
  );
};

export default Icon;
