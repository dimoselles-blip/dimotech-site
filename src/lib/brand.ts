import { findImage, image, type AssetImage } from './images';

/*
 * Logos de la marque, cherchés dans assets/ (dossier logos/ de préférence).
 * Les noms attendus sont listés dans MODIFIER-LE-CONTENU.md ; la recherche
 * est souple pour accepter de petites variations de nom.
 */

/** Logo DIMO Tech (DIMO en bleu, TECH en orange : lisible sur fond sombre). */
export function logoDimoTech(): AssetImage | undefined {
  return (
    image('logos/dimotech-logo-blanc') ??
    image('logos/dimotech-logo') ??
    image('logos/dimo-tech-logo-blanc') ??
    findImage(['dimo', 'logo', 'blanc'], ['academy', 'sadia', 'group']) ??
    findImage(['dimo', 'logo', 'white'], ['academy', 'sadia', 'group']) ??
    findImage(['dimo', 'logo', 'negatif'], ['academy', 'sadia', 'group'])
  );
}

/** Logo DIMO Tech Academy pour fond sombre. */
export function logoAcademy(): AssetImage | undefined {
  return (
    image('logos/dimotech-academy-logo-blanc') ??
    image('logos/dimotech-academy-logo') ??
    findImage(['academy', 'logo', 'blanc']) ??
    findImage(['academy', 'logo', 'white']) ??
    findImage(['academy', 'logo'])
  );
}

/** Logo SADIA blanc. */
export function logoSadia(): AssetImage | undefined {
  return image('logos/sadia-logo-blanc') ?? findImage(['sadia', 'logo', 'blanc']);
}

/** Icône carrée (favicon). */
export function iconeDimoTech(): AssetImage | undefined {
  return image('logos/dimotech-icone') ?? findImage(['dimo', 'icon'], ['academy', 'sadia']);
}
