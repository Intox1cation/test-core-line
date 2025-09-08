'use client';

import { createPortal } from 'react-dom';
import styles from './styles.module.scss';
import clsx from 'clsx';
import { useAppSelector } from '@/store/redux';
import IconButton from '@/ui/IconButton';
import Icon from '@/ui/Icon';
import СloseIcon from '@/assets/svg/close.svg?react';
import { useActions } from '../../hooks/useActions';
import { menu } from '@/config/menu';

export const HeaderDrawer = () => {
  const isOpen = useAppSelector((state) => state.header.isOpen);
  const { handleClose } = useActions();

  return createPortal(
    <div
      className={clsx(styles['drawer'], isOpen ? styles['drawer-open'] : null)}
    >
      <div className={styles['drawer-header']}>
        <IconButton
          aria-label="Закрыть меню"
          edge="right"
          onClick={handleClose}
        >
          <Icon>
            <СloseIcon />
          </Icon>
        </IconButton>
      </div>

      <div className={styles['drawer-inner']}>
        <nav className={styles['drawer-list']}>
          {menu.map((item) => (
            <a
              key={item.key}
              href={item.link}
              className={styles['drawer-link']}
            >
              {item.title}
            </a>
          ))}
        </nav>
      </div>
    </div>,
    document.body
  );
};
