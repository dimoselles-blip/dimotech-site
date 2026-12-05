import { getImage } from 'astro:assets';
import type { AssetImage } from './images';

/**
 * Logo affiché à une hauteur donnée : on sert une copie WebP à la bonne
 * taille (1x et 2x pour les écrans haute densité) au lieu du fichier
 * d'origine. Le dessin du logo n'est pas modifié, seulement sa taille
 * de fichier. Les SVG sont servis tels quels.
 */
export async function logoImage(img: AssetImage, height: number) {
  const width = Math.round((img.meta.width / img.meta.height) * height);
  if (img.isSvg) return { src: img.meta.src, srcset: undefined, width, height };
  const densities = [...new Set([1, 2].map((d) => Math.min(width * d, img.meta.width)))];
  const versions = await Promise.all(
    densities.map((w) => getImage({ src: img.meta, width: w, format: 'webp', quality: 90 })),
  );
  return {
    src: versions.at(-1)!.src,
    srcset: versions.map((v, i) => `${v.src} ${(densities[i]! / width).toFixed(2).replace(/\.?0+$/, '')}x`).join(', '),
    width,
    height,
  };
}
