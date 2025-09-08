import { postsApi } from '../api/posts';
import dayjs from 'dayjs';
import { useEffect } from 'react';
import { queryClient } from '@/config/query-clients';
import type { InfiniteData } from '@tanstack/react-query';
import type { NytArchiveResponse } from '@/types/post';
import type { AxiosResponse } from 'axios';

export const useAutoRefreshPosts = (date: string) => {
  useEffect(() => {
    const id = setInterval(async () => {
      const fresh = await queryClient.fetchQuery({
        ...postsApi.getPostsOptions({
          date: date || dayjs().tz().format('YYYY-MM'),
        }),
      });

      queryClient.setQueryData<
        InfiniteData<{ date: string; posts: AxiosResponse<NytArchiveResponse> }>
      >([postsApi.baseKey], (old) => {
        if (!old) return { pages: [], pageParams: [] };
        return {
          ...old,
          pages: old.pages.map((p) =>
            p.date === date ? { date, posts: fresh } : p
          ),
        };
      });
    }, 30_000);

    return () => clearInterval(id);
  }, [date]);
};
