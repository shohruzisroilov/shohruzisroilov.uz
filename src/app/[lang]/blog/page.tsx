import { JsonLd } from "@/components/ui/json-ld";
import { getDictionary } from "@/lib/i18n/translations";
import { breadcrumbs } from "@/lib/json-ld";
import { pageLanguage, pageMetadata, type LangParams } from "@/lib/metadata";
import { getPosts } from "@/lib/posts";
import BlogClient from "./blog-client";

export async function generateMetadata({ params }: LangParams) {
  const language = await pageLanguage(params);
  const t = getDictionary(language);
  return pageMetadata(language, "/blog", t.blog.title, t.meta.blogText);
}

export default async function BlogPage({ params }: LangParams) {
  const language = await pageLanguage(params);
  return (
    <>
      <JsonLd data={breadcrumbs(language, { name: getDictionary(language).blog.title, path: "/blog" })} />
      <BlogClient posts={getPosts()} />
    </>
  );
}
