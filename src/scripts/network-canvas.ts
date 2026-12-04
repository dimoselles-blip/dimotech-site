/*
 * Animation du motif réseau dans le hero (ordinateur uniquement).
 * Les points dérivent lentement et réagissent un peu au curseur.
 * L'animation s'arrête quand le hero sort de l'écran ou que l'onglet
 * est masqué.
 */
import { makePoints, type NetPoint } from '~/lib/network';

interface Options {
  width: number;
  height: number;
  count: number;
  seed: number;
  maxDist: number;
}

interface MovingPoint extends NetPoint {
  vx: number;
  vy: number;
  ox: number;
  oy: number;
}

const COLORS = {
  dot: [163, 176, 198, 0.55],
  node: [76, 155, 255, 0.9],
  accent: [233, 87, 60, 0.95],
} as const;

export function startNetwork(canvas: HTMLCanvasElement, opts: Options): () => void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return () => {};

  const pts: MovingPoint[] = makePoints(opts).map((p, i) => {
    const angle = ((i * 137.5) % 360) * (Math.PI / 180);
    const speed = 0.05 + ((i * 7) % 10) / 160;
    return { ...p, ox: p.x, oy: p.y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed };
  });

  let scale = 1;
  let offX = 0;
  let offY = 0;
  let dpr = 1;
  const mouse = { x: -9999, y: -9999, active: false };

  const resize = () => {
    const rect = canvas.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(rect.width * dpr);
    canvas.height = Math.round(rect.height * dpr);
    // Même cadrage que le SVG (preserveAspectRatio="xMidYMid slice").
    scale = Math.max(rect.width / opts.width, rect.height / opts.height);
    offX = (rect.width - opts.width * scale) / 2;
    offY = (rect.height - opts.height * scale) / 2;
  };

  const onMove = (e: PointerEvent) => {
    const rect = canvas.getBoundingClientRect();
    mouse.x = (e.clientX - rect.left - offX) / scale;
    mouse.y = (e.clientY - rect.top - offY) / scale;
    mouse.active = true;
  };
  const onLeave = () => {
    mouse.active = false;
  };

  const step = () => {
    const w = opts.width;
    const h = opts.height;
    for (const p of pts) {
      p.x += p.vx;
      p.y += p.vy;
      // Rebond doux sur les bords
      if (p.x < 0 || p.x > w) p.vx *= -1;
      if (p.y < 0 || p.y > h) p.vy *= -1;
      // Attraction légère vers le curseur
      if (mouse.active) {
        const dx = mouse.x - p.x;
        const dy = mouse.y - p.y;
        const d = Math.hypot(dx, dy);
        if (d < 180 && d > 1) {
          const pull = (1 - d / 180) * 0.35;
          p.x += (dx / d) * pull;
          p.y += (dy / d) * pull;
        }
      }
    }
  };

  const draw = () => {
    ctx.setTransform(dpr * scale, 0, 0, dpr * scale, dpr * offX, dpr * offY);
    ctx.clearRect(-offX / scale, -offY / scale, canvas.width / (dpr * scale), canvas.height / (dpr * scale));
    const max = opts.maxDist;
    ctx.lineWidth = 0.6;
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i]!;
      for (let j = i + 1; j < pts.length; j++) {
        const b = pts[j]!;
        const dx = a.x - b.x;
        if (dx > max || dx < -max) continue;
        const d = Math.hypot(dx, a.y - b.y);
        if (d >= max) continue;
        let alpha = (1 - d / max) * 0.5;
        if (mouse.active) {
          const md = Math.hypot(mouse.x - (a.x + b.x) / 2, mouse.y - (a.y + b.y) / 2);
          if (md < 200) alpha *= 1 + (1 - md / 200) * 1.2;
        }
        ctx.strokeStyle = `rgba(76,155,255,${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }
    }
    for (const p of pts) {
      const [r, g, b, a] = COLORS[p.kind];
      ctx.fillStyle = `rgba(${r},${g},${b},${a})`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }
  };

  let raf = 0;
  let running = false;
  const loop = () => {
    step();
    draw();
    raf = requestAnimationFrame(loop);
  };
  const play = () => {
    if (!running) {
      running = true;
      raf = requestAnimationFrame(loop);
    }
  };
  const pause = () => {
    running = false;
    cancelAnimationFrame(raf);
  };

  resize();
  draw();

  const ro = new ResizeObserver(() => {
    resize();
    draw();
  });
  ro.observe(canvas);

  let visible = true;
  const io = new IntersectionObserver(([entry]) => {
    visible = Boolean(entry?.isIntersecting);
    if (visible && !document.hidden) play();
    else pause();
  });
  io.observe(canvas);

  const onVisibility = () => (document.hidden || !visible ? pause() : play());
  document.addEventListener('visibilitychange', onVisibility);
  window.addEventListener('pointermove', onMove, { passive: true });
  document.documentElement.addEventListener('pointerleave', onLeave);

  return () => {
    pause();
    ro.disconnect();
    io.disconnect();
    document.removeEventListener('visibilitychange', onVisibility);
    window.removeEventListener('pointermove', onMove);
    document.documentElement.removeEventListener('pointerleave', onLeave);
  };
}
