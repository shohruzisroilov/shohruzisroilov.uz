import { Hero } from "@/components/sections/hero";
import { LatestPosts } from "@/components/sections/latest-posts";
import { getPosts } from "@/lib/posts";

export default function Home() {
  return (
    <div className="flex flex-col flex-grow">
      <Hero />
      <LatestPosts posts={getPosts().slice(0, 3)} />
    </div>
  );
}
