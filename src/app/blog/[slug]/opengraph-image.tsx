import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { getPostBySlug } from "@/lib/posts";

export const alt = "Shohruz Isroilov blogi";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image({ params }: { params: { slug: string } }) {
  const [regular, bold] = await Promise.all([
    readFile(join(process.cwd(), "src/assets/og/onest-400.ttf")),
    readFile(join(process.cwd(), "src/assets/og/onest-800.ttf")),
  ]);
  const post = getPostBySlug(params.slug);
  const title = post?.title ?? "Shohruz blogi";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#0B1530",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          fontFamily: "Onest",
        }}
      >
        {/* Brand */}
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 44,
              height: 44,
              background: "#EAF0FF",
              borderRadius: 10,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#0B1530",
              fontSize: 26,
              fontWeight: 800,
            }}
          >
            S
          </div>
          <div
            style={{
              color: "#6E8BFF",
              fontSize: 22,
              fontWeight: 800,
              letterSpacing: 2,
              textTransform: "uppercase",
            }}
          >
            Shohruz blogi
          </div>
        </div>

        {/* Title */}
        <div
          style={{
            display: "flex",
            color: "#EAF0FF",
            fontSize: title.length > 70 ? 56 : 72,
            fontWeight: 800,
            lineHeight: 1.1,
            letterSpacing: -1,
            maxWidth: 1000,
          }}
        >
          {title}
        </div>

        {/* Footer */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            color: "#A9B6D6",
            fontSize: 24,
          }}
        >
          <span>shohruzisroilov.uz</span>
          <span>SEO marketing mutaxassisi</span>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Onest", data: regular, weight: 400 },
        { name: "Onest", data: bold, weight: 800 },
      ],
    },
  );
}
