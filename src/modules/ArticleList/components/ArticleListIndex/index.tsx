'use client';

import styles from './styles.module.scss';
import typography from '@/config/theme/typography.module.scss';
import dayjs from 'dayjs';
import { Fragment } from 'react/jsx-runtime';
import ArticleCard from '@/components/ArticleCard';
import clsx from 'clsx';
import { useInfinitePosts } from '../../hooks/useInfinitePosts';
import Loader from '@/components/Loader';
import { useAutoRefreshPosts } from '../../hooks/useAutoRefreshPosts';

export const ArticleListIndex = () => {
  const { posts, isError, isPending, isFetchingNextPage, cursor } =
    useInfinitePosts({
      date: '2025-05',
    });
  useAutoRefreshPosts('2025-05');

  if (isError) return 'Ошибка';

  let currentDay: string | null = null;

  return (
    <>
      <div className={styles['article-list']}>
        {posts?.map(({ id, ...post }) => {
          let caption: React.ReactNode | null = null;
          const postDate = dayjs(post.pub_date).tz();
          const dateKey = postDate.format('YYYY-MM-DD');

          if (!currentDay || currentDay !== dateKey) {
            currentDay = dateKey;

            caption = (
              <span
                className={clsx(
                  styles['article-list-caption'],
                  typography['text-lg']
                )}
              >
                News for {postDate.format('DD.MM.YYYY')}
              </span>
            );
          }

          return (
            <Fragment key={id}>
              {caption}
              <ArticleCard
                cover={post.cover}
                source={post.source}
                title={post.title}
                date={post.pub_date}
                url={post.url}
              />
            </Fragment>
          );
        })}

        {cursor}
        {(isFetchingNextPage || isPending) && (
          <Loader size={36} color="#096FFA" />
        )}
      </div>
    </>
  );
};
