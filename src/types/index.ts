export interface PostMeta {
  slug: string;
  title: string;
  date: string;
  updated: string;
  /** Reading time in minutes. */
  minutes: number;
}

export interface Post extends PostMeta {
  content: string;
}
