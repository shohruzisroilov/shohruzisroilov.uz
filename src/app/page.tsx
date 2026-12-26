import { Hero } from "@/components/sections/hero";
import { Channel, Contact, Project, Topics, Work } from "@/components/sections/home";
import { getPosts } from "@/lib/posts";

export default function Home() {
  return (
    <>
      <Hero posts={getPosts().slice(0, 3)} />
      <Project />
      <Topics />
      <Channel />
      <Work />
      <Contact />
    </>
  );
}
