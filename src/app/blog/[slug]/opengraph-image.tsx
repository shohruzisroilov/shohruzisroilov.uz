import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { getPostBySlug } from "@/lib/posts";
import { NAME, USERNAME } from "@/lib/profile";

export const alt = `Maqola: ${NAME}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const asset = (file: string) => readFile(join(process.cwd(), "src/assets/og", file));

/** Same layout as the site's own sharing image: dark field, title on the left, photo on the right. */
export default async function Image({ params }: { params: { slug: string } }) {
  const [regular, bold, photo] = await Promise.all([
    asset("onest-400.ttf"),
    asset("onest-800.ttf"),
    asset("portrait.jpg"),
  ]);
  const title = getPostBySlug(params.slug)?.title ?? NAME;
  const fontSize = title.length > 60 ? 58 : title.length > 32 ? 74 : 96;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          justifyContent: "space-between",
          padding: 50,
          background: "#0b1530",
          color: "#eaf0ff",
          fontFamily: "Onest",
        }}
      >
        <div
          style={{
            width: 610,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "14px 0 6px 14px",
          }}
        >
          <div style={{ display: "flex", fontSize, fontWeight: 800, lineHeight: 1.02, letterSpacing: "-0.04em" }}>
            {title}
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", fontSize: 34, fontWeight: 800, letterSpacing: "-0.03em" }}>{NAME}</div>
            <div style={{ display: "flex", marginTop: 6, fontSize: 28, color: "#6e8bff" }}>{USERNAME}</div>
          </div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
        <img
          src={`data:image/jpeg;base64,${photo.toString("base64")}`}
          width={424}
          height={530}
          style={{ borderRadius: 20 }}
        />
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
