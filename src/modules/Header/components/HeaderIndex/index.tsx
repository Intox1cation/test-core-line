'use client';

import IconButton from '@/ui/IconButton';
import styles from './styles.module.scss';
import MenuIcon from '@/assets/svg/bar.svg?react';
import Icon from '@/ui/Icon';
import { HeaderDrawer } from '../Drawer';
import { useActions } from '../../hooks/useActions';

export const HeaderIndex = () => {
  const { handleOpen } = useActions();

  return (
    <div className={styles['header']}>
      <div className="container">
        <div className={styles['header-inner']}>
          <div className={styles['header-actions']}>
            <IconButton aria-label="Меню" edge="left" onClick={handleOpen}>
              <Icon>
                <MenuIcon />
              </Icon>
            </IconButton>

            <HeaderDrawer />
          </div>

          <div className={styles['header-logo-text']}>Besider</div>
        </div>
      </div>
    </div>
  );
};
