/**
 * Images de partage (Open Graph) : 1200 × 630 px, générées à la construction.
 *
 * Le texte vient du titre SEO de chaque page (src/content/pages/…/*.yaml,
 * rubrique « seo ») : « Titre — sous-titre | DIMO Tech ». Modifier ce titre
 * met donc aussi l'image à jour.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import satori from 'satori';
import sharp from 'sharp';
import { networkSvg } from '~/lib/network';

const W = 1200;
const H = 630;
const ROOT = process.cwd();

const COLORS = {
  fond: '#050b16',
  texte: '#eef2f8',
  texte2: '#a3b0c6',
  texte3: '#6f7d96',
  orange: '#e9573c',
};

type Node = { type: string; props: Record<string, unknown> };

function h(
  type: string,
  style: Record<string, unknown>,
  children?: unknown,
  extra: Record<string, unknown> = {},
): Node {
  return { type, props: { style, children, ...extra } };
}

const font = (file: string) => readFileSync(join(ROOT, 'node_modules/@fontsource', file));

let fonts: Parameters<typeof satori>[1]['fonts'] | undefined;
function loadFonts() {
  fonts ??= [
    {
      name: 'DM Sans',
      data: font('dm-sans/files/dm-sans-latin-500-normal.woff'),
      weight: 500,
      style: 'normal',
    },
    {
      name: 'Inter',
      data: font('inter/files/inter-latin-400-normal.woff'),
      weight: 400,
      style: 'normal',
    },
    {
      name: 'JetBrains Mono',
      data: font('jetbrains-mono/files/jetbrains-mono-latin-400-normal.woff'),
      weight: 400,
      style: 'normal',
    },
  ];
  return fonts;
}

/** Logo en data URI, avec sa largeur pour la hauteur demandée. */
async function logo(file: string, height: number) {
  const path = join(ROOT, 'assets/logos', file);
  const meta = await sharp(path).metadata();
  const width = Math.round(((meta.width ?? 1) / (meta.height ?? 1)) * height);
  const data = readFileSync(path).toString('base64');
  return { src: `data:image/png;base64,${data}`, width, height };
}

const reseau = (() => {
  const inner = networkSvg({
    width: 640,
    height: 630,
    count: 46,
    seed: 630,
    maxDist: 150,
  });
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="630" viewBox="0 0 640 630">${inner}</svg>`;
  return `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`;
})();

/** Découpe « Titre — sous-titre | DIMO Tech » en titre et sous-titre. */
export function ogText(seoTitle: string): { titre: string; sousTitre: string } {
  let t = seoTitle.replace(/\s*[|—–-]\s*DIMO Tech\s*$/u, '').trim();
  t = t.replace(/^DIMO Tech\s*[—–]\s*/u, '');
  const [titre = t, ...reste] = t.split(/\s+[—–]\s+/u);
  const sousTitre = reste.join(' — ');
  return {
    titre,
    sousTitre: sousTitre.charAt(0).toUpperCase() + sousTitre.slice(1),
  };
}

export interface OgOptions {
  titre: string;
  sousTitre?: string;
  /** Logo du SADIA (version blanche) à droite du logo DIMO Tech. */
  sadia?: boolean;
}

export async function ogImage({ titre, sousTitre, sadia = false }: OgOptions): Promise<Buffer> {
  const dimo = await logo('dimotech-logo.png', 44);
  const sadiaLogo = sadia ? await logo('sadia-logo-blanc.png', 72) : undefined;
  const long = titre.length > 48;

  const tree = h(
    'div',
    {
      width: W,
      height: H,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      padding: '64px 72px',
      boxSizing: 'border-box',
      position: 'relative',
      backgroundColor: COLORS.fond,
      backgroundImage:
        'linear-gradient(to right, rgba(238,242,248,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(238,242,248,0.04) 1px, transparent 1px)',
      backgroundSize: '80px 80px',
      fontFamily: 'Inter',
      color: COLORS.texte,
    },
    [
      h(
        'img',
        {
          position: 'absolute',
          right: 0,
          top: 0,
          width: 640,
          height: 630,
          opacity: 0.55,
        },
        undefined,
        {
          src: reseau,
          width: 640,
          height: 630,
        },
      ),
      h(
        'div',
        {
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        },
        [
          h('img', { width: dimo.width, height: dimo.height }, undefined, dimo),
          sadiaLogo
            ? h('img', { width: sadiaLogo.width, height: sadiaLogo.height }, undefined, sadiaLogo)
            : h(
                'div',
                {
                  fontFamily: 'JetBrains Mono',
                  fontSize: 20,
                  letterSpacing: 3,
                  color: COLORS.texte3,
                },
                'DIMOTECH.FR',
              ),
        ],
      ),
      h('div', { display: 'flex', flexDirection: 'column', maxWidth: 900 }, [
        h('div', {
          width: 14,
          height: 14,
          borderRadius: 7,
          backgroundColor: COLORS.orange,
          marginBottom: 28,
        }),
        h(
          'div',
          {
            fontFamily: 'DM Sans',
            fontWeight: 500,
            fontSize: long ? 58 : 72,
            lineHeight: 1.08,
            letterSpacing: -1.5,
          },
          titre,
        ),
        sousTitre
          ? h(
              'div',
              {
                marginTop: 24,
                fontSize: 30,
                lineHeight: 1.35,
                color: COLORS.texte2,
                maxWidth: 860,
              },
              sousTitre,
            )
          : null,
      ]),
    ],
  );

  const svg = await satori(tree as Parameters<typeof satori>[0], {
    width: W,
    height: H,
    fonts: loadFonts(),
  });
  return sharp(Buffer.from(svg)).png({ compressionLevel: 9, palette: false }).toBuffer();
}
