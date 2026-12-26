"use client";

import { motion, useScroll } from "framer-motion";

export function PostProgress() {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-[60] h-1 origin-left bg-accent"
      style={{ scaleX: scrollYProgress }}
    />
  );
}
