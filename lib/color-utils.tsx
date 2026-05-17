import { getPalette } from "colorthief";
import { cacheTag } from "next/cache";

export async function getCachedPalette(imageUrl: string) {
  "use cache";

  cacheTag(`palette-${imageUrl}`);

  try {
    const response = await fetch(imageUrl);

    if (!response.ok) {
      throw new Error("Failed to fetch image");
    }

    const buffer = Buffer.from(await response.arrayBuffer());

    const palette = await getPalette(Buffer.from(buffer), {
      colorCount: 5,
      quality: 10,
    });

    return palette?.map((color) => color.hex());
  } catch (error) {
    console.error("Color extraction failed:", error);
  }
}
