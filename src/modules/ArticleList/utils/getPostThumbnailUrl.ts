import type { NytMultimedia } from "@/types/post";

export const getPostThumbnailUrl = (multimedia: NytMultimedia[]): string | undefined => {
  if (!multimedia || multimedia.length === 0) return undefined;

  const priority = ["thumbLarge", "thumbnail"];
  for (const type of priority) {
    const item = multimedia.find(m => m.subtype === type);
    if (item) return item.url;
  }

  return multimedia[0]?.url;
}