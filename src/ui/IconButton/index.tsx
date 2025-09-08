'use client';

import clsx from 'clsx';
import styles from './styles.module.scss';

interface ComponentProps {
  onClick?: () => void;
  size?: number | string;
  variant?: 'solid' | 'outline' | 'ghost';
  className?: string;
  children: React.ReactNode;
  edge?: 'left' | 'right';
  'aria-label': string;
}

export const IconButton = ({
  onClick,
  size = 40,
  variant = 'ghost',
  className,
  children,
  edge,
  ...rest
}: ComponentProps) => {
  const style: React.CSSProperties = {
    width: typeof size === 'number' ? `${size}px` : size,
    height: typeof size === 'number' ? `${size}px` : size,
  };

  return (
    <button
      type="button"
      onClick={onClick}
      className={clsx(
        styles.button,
        styles[variant],
        className,
        edge ? styles[`button-edge-${edge}`] : null
      )}
      style={style}
      {...rest}
    >
      {children}
    </button>
  );
};

export default IconButton;
