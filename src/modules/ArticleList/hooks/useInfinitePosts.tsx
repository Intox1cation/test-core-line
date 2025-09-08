import { useInfiniteQuery } from '@tanstack/react-query';
import { postsApi } from '../api/posts';
import dayjs from 'dayjs';
import { useIntersectionObserver } from 'usehooks-ts';
import { useEffect } from 'react';
import { transformPost } from '../utils/transformPost';

interface HookProps {
  date?: string;
}

export const useInfinitePosts = ({ date }: HookProps) => {
  const { data, isError, isPending, isFetchingNextPage, fetchNextPage } =
    useInfiniteQuery({
      ...postsApi.getInfinitePostsOptions({
        date: date || dayjs().tz().format('YYYY-MM'),
      }),
      retry: 0,
    });

  const posts = data
    ? data.pages
        .flatMap((page) => page.posts.data.response.docs.map(transformPost))
        .sort(
          (a, b) =>
            new Date(b.pub_date).getTime() - new Date(a.pub_date).getTime()
        )
    : [];

  const { isIntersecting, ref: cursorRef } = useIntersectionObserver();

  useEffect(() => {
    if (isIntersecting) {
      fetchNextPage();
    }
  }, [isIntersecting, fetchNextPage]);

  const cursor = (
    <div
      style={{
        position: 'absolute',
        bottom: '160px',
      }}
      ref={cursorRef}
    ></div>
  );

  return {
    posts,
    isError,
    isPending,
    isFetchingNextPage,
    cursor,
  };
};
