import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const OG_SIZE = { width: 1200, height: 630 };

/** Fonts of the share pictures. next.config.mjs ships these files with the functions. */
export async function ogFonts() {
  const [regular, bold] = await Promise.all(
    ["onest-400.ttf", "onest-800.ttf"].map((file) => readFile(join(process.cwd(), "src/assets/og", file)))
  );
  return [
    { name: "Onest", data: regular, weight: 400 as const },
    { name: "Onest", data: bold, weight: 800 as const },
  ];
}
