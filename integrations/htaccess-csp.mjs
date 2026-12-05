/**
 * Complète la politique de sécurité (CSP) du fichier .htaccess.
 *
 * Astro intègre quelques petits scripts directement dans les pages. Plutôt
 * que d'autoriser tous les scripts intégrés (« unsafe-inline »), on autorise
 * seulement ceux du site, par leur empreinte (sha256). Après la construction,
 * cette intégration lit toutes les pages, calcule les empreintes et remplace
 * le mot CSP_SCRIPT_HASHES dans dist/.htaccess.
 */
import { createHash } from 'node:crypto';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const TOKEN = 'CSP_SCRIPT_HASHES';
const SCRIPT = /<script\b([^>]*)>([\s\S]*?)<\/script>/gi;
const EXECUTABLE_TYPES = new Set(['', 'module', 'text/javascript', 'application/javascript']);

async function* htmlFiles(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) yield* htmlFiles(path);
    else if (entry.name.endsWith('.html')) yield path;
  }
}

/** Script exécuté par le navigateur et écrit dans la page (pas de src, pas de JSON-LD). */
function isInlineScript(attrs) {
  if (/\bsrc\s*=/i.test(attrs)) return false;
  const type = /\btype\s*=\s*["']?([^"'\s>]+)/i.exec(attrs)?.[1] ?? '';
  return EXECUTABLE_TYPES.has(type.toLowerCase());
}

export default function htaccessCsp() {
  return {
    name: 'dimo:htaccess-csp',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const root = fileURLToPath(dir);
        const hashes = new Set();
        for await (const file of htmlFiles(root)) {
          const html = await readFile(file, 'utf8');
          for (const [, attrs, body] of html.matchAll(SCRIPT)) {
            if (!isInlineScript(attrs)) continue;
            hashes.add(`'sha256-${createHash('sha256').update(body, 'utf8').digest('base64')}'`);
          }
        }

        const path = join(root, '.htaccess');
        const conf = await readFile(path, 'utf8').catch(() => null);
        if (conf === null) {
          logger.warn('dist/.htaccess introuvable : politique de sécurité non complétée.');
          return;
        }
        if (!conf.includes(TOKEN)) {
          logger.warn(`Le mot ${TOKEN} manque dans public/.htaccess : politique de sécurité non complétée.`);
          return;
        }
        await writeFile(path, conf.replaceAll(TOKEN, [...hashes].sort().join(' ')));
        logger.info(`.htaccess : ${hashes.size} scripts intégrés autorisés par empreinte.`);
      },
    },
  };
}
