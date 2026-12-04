/**
 * Génère /api/formulaires.json au moment du build.
 *
 * form.php lit ce fichier pour :
 * - connaître les valeurs autorisées (sujets, profils, objectifs, budgets…),
 *   toujours identiques à celles des formulaires du site ;
 * - afficher ses messages d'erreur dans la bonne langue ;
 * - écrire les intitulés des champs dans l'e-mail de notification.
 *
 * Tous ces textes viennent de src/content/site/fr.yaml et en.yaml :
 * rien à modifier ici.
 */
import type { APIRoute } from 'astro';
import { LANGS, ROUTES } from '~/i18n/routes';
import { getPage, getSite } from '~/lib/content';
import { isFilled } from '~/lib/text';

export const GET: APIRoute = async () => {
  const out: Record<string, unknown> = {};

  for (const lang of LANGS) {
    const [site, sadia] = await Promise.all([getSite(lang), getPage('sadia', 'sadia', lang)]);
    const f = site.formulaires;
    out[lang] = {
      merci: ROUTES.merci[lang],
      erreurs: f.erreurs,
      pageErreur: f.pageErreur,
      champs: Object.fromEntries(Object.entries(f.champs).map(([cle, champ]) => [cle, champ.label])),
      options: Object.fromEntries(
        Object.entries(f.options).map(([cle, liste]) => [
          cle,
          Object.fromEntries(liste.map((o) => [o.valeur, o.label])),
        ]),
      ),
      niveaux: sadia.partenariat.niveaux.filter((n) => isFilled(n.nom)).map((n) => n.nom),
    };
  }

  return new Response(JSON.stringify(out, null, 2), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
