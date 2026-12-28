export interface PostMeta {
  slug: string;
  title: string;
  date: string;
  updated: string;
  /** The first lines of the article as plain text */
  excerpt: string;
}

export interface Post extends PostMeta {
  content: string;
}
