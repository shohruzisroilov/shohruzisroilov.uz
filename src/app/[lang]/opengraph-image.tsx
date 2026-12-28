import { ImageResponse } from "next/og";
import { getDictionary } from "@/lib/i18n/translations";
import { pageLanguage, type LangParams } from "@/lib/metadata";
import { OG_SIZE, ogFonts } from "@/lib/og";

export const alt = "Shohruz Isroilov";
export const size = OG_SIZE;
export const contentType = "image/png";

export default async function Image({ params }: LangParams) {
  const { hero } = getDictionary(await pageLanguage(params));

  return new ImageResponse(
    (
      <div
        style={{
          background: "#0B1530",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "Onest",
        }}
      >
        <div style={{ fontSize: 84, fontWeight: 800, color: "#EAF0FF", marginBottom: 20 }}>{hero.name}</div>
        <div style={{ fontSize: 34, color: "#A9B6D6" }}>{hero.tagline}</div>
      </div>
    ),
    { ...size, fonts: await ogFonts() }
  );
}
