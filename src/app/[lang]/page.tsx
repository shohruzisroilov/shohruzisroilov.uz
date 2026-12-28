import { Hero } from "@/components/sections/hero";
import { SearchDemo } from "@/components/sections/search-demo";
import { Services } from "@/components/sections/services";
import { FeaturedProject } from "@/components/sections/featured-project";
import { HowIWork } from "@/components/sections/how-i-work";
import { LatestPosts } from "@/components/sections/latest-posts";
import { getPosts } from "@/lib/posts";

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <SearchDemo />
      <FeaturedProject />
      <HowIWork />
      <LatestPosts posts={getPosts().slice(0, 3)} />
    </>
  );
}
