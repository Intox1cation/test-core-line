'use client';

import dayjs from 'dayjs';
import styles from './styles.module.scss';
import { memo } from 'react';

interface ComponentProps {
  cover?: string;
  source: string;
  title: string;
  date: string;
  url: string;
}

export const ArticleCard = memo((props: ComponentProps) => {
  const { cover, source, title, date, url } = props;

  return (
    <div className={styles['card']}>
      <div className={styles['card-source']}>{source}</div>
      <div className={styles['card-image']}>
        {cover ? (
          <img src={`https://www.nytimes.com/${cover}`} alt={title} />
        ) : null}
      </div>
      <div className={styles['card-body']}>
        <a href={url} className={styles['card-title']} target="_blank">
          {title}
        </a>
        <p className={styles['card-date']}>
          <time dateTime={date}>
            {dayjs(date).tz().format('MMM DD, YYYY, hh.mm A')}
          </time>
        </p>
      </div>
    </div>
  );
});

export default ArticleCard;
