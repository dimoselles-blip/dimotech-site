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

/** Image fixe du motif, en SVG (mobile, mouvement réduit, et avant le canvas). */
export function networkSvg(opts: NetworkOptions & { maxDist: number }): string {
  const pts = makePoints(opts);
  const links = makeLinks(pts, opts.maxDist);
  const f = (n: number) => Math.round(n * 10) / 10;
  const lines = links
    .map(
      ([i, j, w]) =>
        `<line x1="${f(pts[i]!.x)}" y1="${f(pts[i]!.y)}" x2="${f(pts[j]!.x)}" y2="${f(pts[j]!.y)}" stroke-opacity="${(w * 0.5).toFixed(2)}"/>`,
    )
    .join('');
  const dots = pts
    .map((p) => {
      const fill = p.kind === 'accent' ? '#E9573C' : p.kind === 'node' ? '#4C9BFF' : '#A3B0C6';
      const op = p.kind === 'dot' ? 0.55 : 0.9;
      return `<circle cx="${f(p.x)}" cy="${f(p.y)}" r="${p.r}" fill="${fill}" fill-opacity="${op}"/>`;
    })
    .join('');
  return `<g stroke="#4C9BFF" stroke-width="0.6">${lines}</g><g>${dots}</g>`;
}
