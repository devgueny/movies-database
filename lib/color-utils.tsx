import { getPalette } from "colorthief";

export async function getPaletteFromImage(imageUrl: string) {
  const response = await fetch(imageUrl, {
    next: {
      revalidate: 60 * 60 * 24 * 30,
    },
  });

  const buffer = Buffer.from(await response.arrayBuffer());

  const palette = await getPalette(buffer, {
    colorCount: 5,
    quality: 10,
  });

  return palette?.map((color) => color.hex());
}
