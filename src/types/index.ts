export interface PostMeta {
  slug: string;
  title: string;
  date: string;
  updated: string;
}

export interface Post extends PostMeta {
  content: string;
}
