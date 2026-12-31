// Interactive 3D Rotating Layered Architecture Wireframe (MVC / DAO / Database layers)
export function initSpecsCanvas(canvas: HTMLCanvasElement | null): () => void {
  if (!canvas) return () => {};
  const ctx = canvas.getContext('2d');
  if (!ctx) return () => {};

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let angle = 0.55;
  const targetSpeed = 0.007;
  let hoverBoost = 0;
  let rafId = 0;

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.floor(canvas.clientWidth * dpr);
    const h = Math.floor(canvas.clientHeight * dpr);
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
  };

  const onEnter = () => {
    hoverBoost = 0.016;
  };
  const onLeave = () => {
    hoverBoost = 0;
  };

  const parent = canvas.parentElement;
  parent?.addEventListener('pointerenter', onEnter);
  parent?.addEventListener('pointerleave', onLeave);
  window.addEventListener('resize', resize, { passive: true });
  resize();

  const layers = [-0.62, -0.2, 0.22, 0.64];
  const half = 0.66;
  const tilt = 0.36;

  const project = (x: number, y: number, z: number, cx: number, cy: number, s: number) => {
    const cosA = Math.cos(angle);
    const sinA = Math.sin(angle);
    const rx = x * cosA - z * sinA;
    const rz = x * sinA + z * cosA;
    return {
      x: cx + rx * s,
      y: cy - y * s * 0.72 + rz * s * tilt,
    };
  };

  const draw = () => {
    resize();
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    const isDark = document.documentElement.getAttribute('data-theme') !== 'light';
    const strokeMain = isDark
      ? 'rgba(237, 247, 255, 0.24)'
      : 'rgba(9, 17, 31, 0.22)';
    const strokeAccent = isDark
      ? 'rgba(53, 201, 255, 0.85)'
      : 'rgba(0, 125, 168, 0.85)';
    const fillAccent = isDark
      ? 'rgba(53, 201, 255, 0.08)'
      : 'rgba(0, 125, 168, 0.08)';

    const cx = w * 0.72;
    const cy = h * 0.45;
    const s = Math.min(w, h) * 0.36;

    if (!prefersReduced) {
      angle += targetSpeed + hoverBoost;
    }

    ctx.lineWidth = Math.max(1.2, w / 460);

    // Draw stacked isometric architectural plates (UI, Controller, DAO, DB)
    layers.forEach((ly, idx) => {
      const corners = [
        project(-half, ly, -half, cx, cy, s),
        project(half, ly, -half, cx, cy, s),
        project(half, ly, half, cx, cy, s),
        project(-half, ly, half, cx, cy, s),
      ];
      ctx.beginPath();
      ctx.moveTo(corners[0].x, corners[0].y);
      for (let i = 1; i < corners.length; i++) {
        ctx.lineTo(corners[i].x, corners[i].y);
      }
      ctx.closePath();
      if (idx === 2 || idx === 3) {
        ctx.fillStyle = fillAccent;
        ctx.fill();
      }
      ctx.strokeStyle = idx === 2 ? strokeAccent : strokeMain;
      ctx.stroke();
    });

    // Vertical connecting pillars between architectural layers
    const pillarCoords = [
      [-half, -half],
      [half, -half],
      [half, half],
      [-half, half],
    ];
    pillarCoords.forEach(([px, pz], idx) => {
      const top = project(px, layers[layers.length - 1], pz, cx, cy, s);
      const bot = project(px, layers[0], pz, cx, cy, s);
      ctx.beginPath();
      ctx.strokeStyle = idx % 2 === 0 ? strokeAccent : strokeMain;
      ctx.moveTo(top.x, top.y);
      ctx.lineTo(bot.x, bot.y);
      ctx.stroke();
    });

    if (!prefersReduced) {
      rafId = requestAnimationFrame(draw);
    }
  };

  rafId = requestAnimationFrame(draw);

  return () => {
    cancelAnimationFrame(rafId);
    parent?.removeEventListener('pointerenter', onEnter);
    parent?.removeEventListener('pointerleave', onLeave);
    window.removeEventListener('resize', resize);
  };
}
