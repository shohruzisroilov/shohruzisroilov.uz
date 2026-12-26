import { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Shohruz Isroilov",
    short_name: "Shohruz",
    description:
      "Shohruz Isroilovning shaxsiy sayti va blogi.",
    start_url: "/",
    display: "standalone",
    background_color: "#eaf0ff",
    theme_color: "#eaf0ff",
    icons: [{ src: "/icon.png", sizes: "512x512", type: "image/png" }],
  };
}
