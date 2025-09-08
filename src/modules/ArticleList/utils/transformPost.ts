import type { NytArticle } from "@/types/post";
import { getPostThumbnailUrl } from "./getPostThumbnailUrl";

export const transformPost = (post: NytArticle) => {
  return {
    id: post._id,
    title: post.abstract,
    url: post.web_url,
    source: post.source,
    cover: getPostThumbnailUrl(post.multimedia),
    pub_date: post.pub_date
  }
}