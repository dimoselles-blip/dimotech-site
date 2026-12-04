import type { ImageMetadata } from 'astro';

/**
 * Toutes les images du dossier `assets/` (à la racine du projet) sont
 * détectées automatiquement. Ajouter un fichier suffit : s'il manque,
 * le composant qui l'utilise ne s'affiche pas (jamais d'image cassée).
 */
const files = import.meta.glob<{ default: ImageMetadata }>(
  '/assets/**/*.{jpg,jpeg,png,webp,avif,svg,JPG,JPEG,PNG,WEBP}',
  { eager: true },
);

export interface AssetImage {
  /** Chemin relatif au dossier assets, ex. "photos/sadia-2026-gala-01.jpg" */
  path: string;
  /** Nom du fichier sans extension, ex. "sadia-2026-gala-01" */
  name: string;
  meta: ImageMetadata;
  isSvg: boolean;
}

const all: AssetImage[] = Object.entries(files)
  .map(([key, mod]) => {
    const path = key.replace(/^\/assets\//, '');
    const file = path.split('/').pop() ?? path;
    return {
      path,
      name: file.replace(/\.[^.]+$/, ''),
      meta: mod.default,
      isSvg: /\.svg$/i.test(file),
    };
  })
  .sort((a, b) => a.path.localeCompare(b.path, 'fr', { numeric: true }));

const noExt = (p: string) => p.replace(/\.[^./]+$/, '').toLowerCase();

/**
 * Une image précise : `image('photos/morelle-atin-portrait')` (extension
 * facultative). Si le fichier n'est pas dans le dossier indiqué, on le
 * cherche par son nom dans tout le dossier assets/.
 */
export function image(path: string): AssetImage | undefined {
  const wanted = noExt(path);
  const exact = all.find((img) => noExt(img.path) === wanted);
  if (exact) return exact;
  const name = wanted.split('/').pop() ?? wanted;
  return all.find((img) => img.name.toLowerCase() === name);
}

/** Recherche souple : premier fichier dont le nom contient tous les mots donnés. */
export function findImage(words: string[], exclude: string[] = []): AssetImage | undefined {
  return all.find((img) => {
    const n = img.name.toLowerCase();
    return words.every((w) => n.includes(w)) && !exclude.some((w) => n.includes(w));
  });
}

/** Toutes les images dont le nom commence par `prefix`, où qu'elles soient. */
export function imagesNamed(prefix: string): AssetImage[] {
  const p = prefix.toLowerCase();
  return all.filter((img) => img.name.toLowerCase().startsWith(p));
}

/** Les images d'un dossier, filtrées éventuellement par début de nom. */
export function images(folder: string, prefix = ''): AssetImage[] {
  const dir = folder.replace(/\/$/, '') + '/';
  return all.filter(
    (img) =>
      img.path.startsWith(dir) &&
      !img.path.slice(dir.length).includes('/') &&
      img.name.toLowerCase().startsWith(prefix.toLowerCase()),
  );
}

/** Première image trouvée parmi plusieurs noms possibles. */
export function firstImage(...paths: string[]): AssetImage | undefined {
  for (const p of paths) {
    const found = image(p);
    if (found) return found;
  }
  return undefined;
}

/** « bibliotheque-benin-excellence » → « Bibliotheque Benin Excellence » */
export function nameFromFile(name: string): string {
  return name
    .replace(/[-_]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/(^|\s)\S/g, (c) => c.toUpperCase());
}
