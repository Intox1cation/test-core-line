'use client';

import styles from './styles.module.scss';
import LoadingIcon from '@/assets/svg/loading.svg?react';
import Icon from '@/ui/Icon';
import { memo } from 'react';

interface ComponentProps {
  size?: number | string;
  color?: string;
}

export const Loader = memo((props: ComponentProps) => {
  return (
    <div className={styles['loader']}>
      <Icon className={styles['loader-icon']} {...props}>
        <LoadingIcon />
      </Icon>
    </div>
  );
});

export default Loader;
