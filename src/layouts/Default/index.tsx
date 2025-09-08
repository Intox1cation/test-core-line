'use client';

import { FooterModule } from '@/modules/Footer';
import { HeaderModule } from '@/modules/Header';
import styles from './styles.module.scss';

interface ComponentProps {
  children: React.ReactNode;
}

export const DefaultLayout = ({ children }: ComponentProps) => {
  return (
    <div className={styles['wrapper']}>
      <HeaderModule />

      <main className={styles['main']}>{children}</main>

      <FooterModule />
    </div>
  );
};

export default DefaultLayout;
