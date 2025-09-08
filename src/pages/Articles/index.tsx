'use client';

import DefaultLayout from '@/layouts/Default';
import clsx from 'clsx';
import styles from './styles.module.scss';
import { ArticleListModule } from '@/modules/ArticleList';

function ArticlesPage() {
  return (
    <DefaultLayout>
      <div className={clsx('container', styles['page'])}>
        <ArticleListModule />
      </div>
    </DefaultLayout>
  );
}

export default ArticlesPage;
