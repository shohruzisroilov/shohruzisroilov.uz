import { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Shohruz Isroilov",
    short_name: "Shohruz",
    description:
      "Shohruz Isroilov, biznes uchun IT va marketing.",
    start_url: "/",
    display: "standalone",
    background_color: "#EAF0FF",
    theme_color: "#0B1530",
    icons: [{ src: "/icon.png", sizes: "512x512", type: "image/png" }],
  };
}
