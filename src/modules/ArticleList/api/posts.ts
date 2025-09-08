import { $api } from "@/config/api";
import { API_KEY } from "@/config/app";
import type { NytArchiveResponse } from "@/types/post";
import { infiniteQueryOptions, queryOptions } from "@tanstack/react-query";
import dayjs from "dayjs";

const BASE_URL = '/svc/archive/v1';

interface IGetPostsOptions {
  date: string;
}

interface IGetPosts extends IGetPostsOptions {
  signal?: AbortSignal;
}

export const postsApi = {
  baseKey: 'posts',
  getPosts: async ({
    signal, date
  }: IGetPosts) => {
    const parsed = dayjs(date).tz();

    return await $api.get<NytArchiveResponse>(`${BASE_URL}/${parsed.year()}/${parsed.month() + 1}.json?api-key=${API_KEY}`, { signal })
  },
  getInfinitePosts: async ({
    signal, date
  }: IGetPosts) => {
    const parsed = dayjs(date).tz();

    return {
      posts: await $api.get<NytArchiveResponse>(`${BASE_URL}/${parsed.year()}/${parsed.month() + 1}.json?api-key=${API_KEY}`, { signal }),
      date
    }
  },

  // React Query Options
  getPostsOptions: ({ date }: IGetPostsOptions) => {
    return queryOptions({
      queryKey: [postsApi.baseKey, date],
      queryFn: ({ signal }) => postsApi.getPosts({
        date,
        signal
      }),
    });
  },
  getInfinitePostsOptions: (options: IGetPostsOptions) => {
    return infiniteQueryOptions({
      queryKey: [postsApi.baseKey],
      queryFn: ({ signal, pageParam: date }) => postsApi.getInfinitePosts({
        date,
        signal
      }),
      initialPageParam: dayjs(options.date).tz().format('YYYY-MM'),
      getNextPageParam: (lastPage) => {
        const nextDate = dayjs(lastPage.date).tz().subtract(1, 'month');

        return nextDate.isBefore('1851-01', 'month') ? undefined : nextDate.format('YYYY-MM');
      },
    });
  }
};