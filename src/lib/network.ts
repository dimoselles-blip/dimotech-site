/*
 * Motif réseau (points reliés), inspiré des logos DIMO et SADIA.
 * Le même générateur produit l'image fixe (SVG, au build) et le point
 * de départ de l'animation canvas : le passage de l'un à l'autre est
 * invisible.
 */

export interface NetPoint {
  x: number;
  y: number;
  r: number;
  kind: 'dot' | 'node' | 'accent';
}

export interface NetworkOptions {
  width: number;
  height: number;
  count: number;
  seed?: number;
}

/** Générateur pseudo-aléatoire déterministe (mulberry32). */
export function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function makePoints({ width, height, count, seed = 2022 }: NetworkOptions): NetPoint[] {
  const rand = rng(seed);
  const pts: NetPoint[] = [];
  for (let i = 0; i < count; i++) {
    // Plus dense à droite, pour laisser respirer le texte à gauche.
    const x = Math.pow(rand(), 0.55) * width;
    const y = rand() * height;
    const k = rand();
    const kind: NetPoint['kind'] = k > 0.975 ? 'accent' : k > 0.88 ? 'node' : 'dot';
    pts.push({ x, y, r: kind === 'dot' ? 1.1 : kind === 'node' ? 1.9 : 2.4, kind });
  }
  return pts;
}

export function makeLinks(points: NetPoint[], maxDist: number): Array<[number, number, number]> {
  const links: Array<[number, number, number]> = [];
  for (let i = 0; i < points.length; i++) {
    for (let j = i + 1; j < points.length; j++) {
      const a = points[i]!;
      const b = points[j]!;
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      if (d < maxDist) links.push([i, j, 1 - d / maxDist]);
    }
  }
  return links;
}

/**
 * Image fixe du motif, en SVG (mobile, mouvement réduit, et avant le canvas).
 * Pour garder le HTML léger, les traits sont regroupés en quelques tracés
 * (un par niveau d'opacité) et les points dessinés comme des traits de
 * longueur nulle à bouts ronds ; coordonnées arrondies au pixel.
 */
export function networkSvg(opts: NetworkOptions & { maxDist: number }): string {
  const pts = makePoints(opts);
  const links = makeLinks(pts, opts.maxDist);
  const r = (n: number) => Math.round(n);

  // Traits : opacité arrondie au 0,05 le plus proche.
  const byOpacity = new Map<string, string[]>();
  for (const [i, j, w] of links) {
    const op = (Math.round(w * 0.5 * 20) / 20).toFixed(2);
    if (op === '0.00') continue;
    const a = pts[i]!;
    const b = pts[j]!;
    const seg = `M${r(a.x)} ${r(a.y)} ${r(b.x)} ${r(b.y)}`;
    byOpacity.set(op, [...(byOpacity.get(op) ?? []), seg]);
  }
  const lines = [...byOpacity]
    .map(([op, segs]) => `<path stroke-opacity="${op}" d="${segs.join('')}"/>`)
    .join('');

  // Points : un tracé par type (couleur, opacité, taille).
  const styles = {
    dot: { color: '#A3B0C6', op: 0.55 },
    node: { color: '#4C9BFF', op: 0.9 },
    accent: { color: '#E9573C', op: 0.9 },
  } as const;
  const dots = (Object.keys(styles) as Array<keyof typeof styles>)
    .map((kind) => {
      const group = pts.filter((p) => p.kind === kind);
      if (!group.length) return '';
      const { color, op } = styles[kind];
      const d = group.map((p) => `M${r(p.x)} ${r(p.y)}h0`).join('');
      return `<path stroke="${color}" stroke-opacity="${op}" stroke-width="${group[0]!.r * 2}" d="${d}"/>`;
    })
    .join('');

  return `<g fill="none" stroke="#4C9BFF" stroke-width="0.6">${lines}</g><g fill="none" stroke-linecap="round">${dots}</g>`;
}
