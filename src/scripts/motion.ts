/*
 * Animations au défilement (GSAP + ScrollTrigger + SplitText).
 * Chargées seulement sur les pages qui les utilisent, après le reste.
 * Avec « mouvement réduit », rien n'est chargé : tout est visible tout de suite.
 *
 * Attributs utilisés dans les composants :
 *   data-reveal="lines"  titre qui apparaît ligne par ligne
 *   data-reveal="image"  image dévoilée par clip-path
 *   data-reveal          bloc qui monte légèrement en apparaissant
 *   data-draw            filet qui se dessine
 *   data-count="100"     chiffre qui compte une seule fois (bandeau de preuves)
 */

const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

async function init() {
  const [{ gsap }, { ScrollTrigger }, { SplitText }] = await Promise.all([
    import('gsap'),
    import('gsap/ScrollTrigger'),
    import('gsap/SplitText'),
  ]);
  gsap.registerPlugin(ScrollTrigger, SplitText);
  gsap.defaults({ ease: 'expo.out', duration: 1 });

  const once = (trigger: Element, start = 'top 88%') => ({ trigger, start, once: true });

  // Titres : ligne par ligne, avec masque
  document.querySelectorAll<HTMLElement>('[data-reveal="lines"]').forEach((el) => {
    SplitText.create(el, {
      type: 'lines',
      // Titres : SplitText leur donne un aria-label (texte lu d'un seul tenant).
      // Paragraphes : aria-label y est interdit ; découpé en lignes, le texte
      // reste lisible tel quel par les lecteurs d'écran.
      aria: /^H[1-6]$/.test(el.tagName) ? 'auto' : 'none',
      mask: 'lines',
      autoSplit: true,
      linesClass: 'split-line',
      onSplit(self) {
        return gsap.from(self.lines, {
          yPercent: 110,
          duration: 1.1,
          stagger: 0.09,
          scrollTrigger: once(el),
        });
      },
    });
  });

  // Blocs : légère montée + fondu, par petits groupes
  const blocks = gsap.utils.toArray<HTMLElement>('[data-reveal]:not([data-reveal="lines"]):not([data-reveal="image"])');
  if (blocks.length) {
    gsap.set(blocks, { opacity: 0, y: 24 });
    ScrollTrigger.batch(blocks, {
      start: 'top 90%',
      once: true,
      onEnter: (batch) =>
        gsap.to(batch, { opacity: 1, y: 0, duration: 0.9, stagger: 0.08, overwrite: true }),
    });
  }

  // Images : dévoilement par le bas
  document.querySelectorAll<HTMLElement>('[data-reveal="image"]').forEach((el) => {
    const img = el.querySelector('img');
    const tl = gsap.timeline({ scrollTrigger: once(el, 'top 85%') });
    tl.fromTo(
      el,
      { clipPath: 'inset(100% 0% 0% 0%)' },
      { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.4, ease: 'expo.inOut' },
    );
    if (img) tl.from(img, { scale: 1.12, duration: 1.8, ease: 'expo.out' }, 0.1);
  });

  // Filets qui se dessinent
  document.querySelectorAll<HTMLElement>('[data-draw]').forEach((el) => {
    const vertical = el.offsetHeight > el.offsetWidth;
    gsap.from(el, {
      [vertical ? 'scaleY' : 'scaleX']: 0,
      duration: 1.4,
      ease: 'expo.inOut',
      scrollTrigger: once(el, 'top 92%'),
    });
  });

  // Chiffres clés : comptent une seule fois
  document.querySelectorAll<HTMLElement>('[data-count]').forEach((el) => {
    const target = Number(el.dataset.count);
    if (!Number.isFinite(target)) return;
    const counter = { value: 0 };
    el.textContent = '0';
    gsap.to(counter, {
      value: target,
      duration: 1.6,
      ease: 'power3.out',
      scrollTrigger: once(el, 'top 95%'),
      onUpdate: () => {
        el.textContent = String(Math.round(counter.value));
      },
    });
  });
}

if (!reduce.matches) {
  const start = () => void init();
  if (document.readyState === 'complete') start();
  else window.addEventListener('load', start, { once: true });
}
