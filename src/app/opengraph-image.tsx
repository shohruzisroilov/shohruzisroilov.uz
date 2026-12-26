import { ImageResponse } from "next/og";

export const runtime = "edge";

export const alt = "Shohruz Isroilov";
export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default async function Image() {
  const [regular, bold] = await Promise.all([
    fetch(new URL("../assets/og/onest-400.ttf", import.meta.url)).then((r) => r.arrayBuffer()),
    fetch(new URL("../assets/og/onest-800.ttf", import.meta.url)).then((r) => r.arrayBuffer()),
  ]);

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
        <div
          style={{
            fontSize: 84,
            fontWeight: 800,
            color: "#EAF0FF",
            marginBottom: 20,
          }}
        >
          Shohruz Isroilov
        </div >
        <div
          style={{
            fontSize: 34,
            color: "#A9B6D6",
          }}
        >
          Biznes uchun IT va marketing
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Onest", data: regular, weight: 400 },
        { name: "Onest", data: bold, weight: 800 },
      ],
    }
  );
}
