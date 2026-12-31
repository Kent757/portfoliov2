// Interactive 3D Floating Architecture Stack (MVC / DAO / JDBC layers)
export function initSpecsCanvas(canvas: HTMLCanvasElement | null): () => void {
  if (!canvas) return () => {};
  const ctx = canvas.getContext('2d');
  if (!ctx) return () => {};

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let angle = 0.68;
  let time = 0;
  let hoverBoost = 0;
  let targetHover = 0;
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
    targetHover = 1;
  };
  const onLeave = () => {
    targetHover = 0;
  };

  const parent = canvas.parentElement;
  parent?.addEventListener('pointerenter', onEnter);
  parent?.addEventListener('pointerleave', onLeave);
  window.addEventListener('resize', resize, { passive: true });
  resize();

  const layers = [
    { y: -0.58, accent: false, label: 'JDBC' },
    { y: 0.0, accent: true, label: 'DAO' },
    { y: 0.58, accent: false, label: 'MVC' },
  ];

  const half = 0.64;
  const tilt = 0.4;

  const project = (
    x: number,
    y: number,
    z: number,
    cx: number,
    cy: number,
    s: number,
    curAngle: number
  ) => {
    const cosA = Math.cos(curAngle);
    const sinA = Math.sin(curAngle);
    const rx = x * cosA - z * sinA;
    const rz = x * sinA + z * cosA;
    return {
      x: cx + rx * s,
      y: cy - y * s * 0.64 + rz * s * tilt,
      z: rz,
    };
  };

  const drawBackgroundGrid = (
    w: number,
    h: number,
    cx: number,
    cy: number,
    isDark: boolean
  ) => {
    const spacing = Math.max(22, Math.min(w, h) * 0.068);
    const radius = Math.max(w, h) * 0.58;
    const dotBase = isDark ? '125, 204, 244' : '0, 125, 168';

    for (let gx = spacing * 0.5; gx < w; gx += spacing) {
      for (let gy = spacing * 0.5; gy < h; gy += spacing) {
        const dx = gx - cx;
        const dy = gy - cy;
        const dist = Math.hypot(dx, dy);
        if (dist > radius) continue;
        const alpha = (1 - dist / radius) * (isDark ? 0.16 : 0.13);
        ctx.fillStyle = `rgba(${dotBase}, ${alpha.toFixed(3)})`;
        ctx.fillRect(gx - 1, gy - 1, 2, 2);
      }
    }
  };

  const draw = () => {
    resize();
    const w = canvas.width;
    const h = canvas.height;
    if (w === 0 || h === 0) return;

    ctx.clearRect(0, 0, w, h);

    const isDark = document.documentElement.getAttribute('data-theme') !== 'light';
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const cssW = w / dpr;

    hoverBoost += (targetHover - hoverBoost) * 0.08;
    if (!prefersReduced) {
      angle += 0.0045 + hoverBoost * 0.011;
      time += 0.022 + hoverBoost * 0.018;
    }

    // Frame the stack completely inside the upper clear zone so it never clips or hits the footer text
    const isCompact = cssW < 420;
    const cx = isCompact ? w * 0.5 : w * 0.68;
    const baseCy = h * 0.36;
    const floatOffset = prefersReduced ? 0 : Math.sin(time) * (h * 0.012);
    const cy = baseCy + floatOffset;

    const maxHalfX = isCompact ? w * 0.34 : w * 0.24;
    const maxHalfY = h * 0.24;
    const s = Math.min(maxHalfX / (half * Math.SQRT2), maxHalfY / (0.64 + half * tilt));

    // Ambient radial studio glow behind the stack
    const glowR = s * 1.65;
    const glow = ctx.createRadialGradient(cx, cy, s * 0.1, cx, cy, glowR);
    if (isDark) {
      glow.addColorStop(0, `rgba(53, 201, 255, ${(0.2 + hoverBoost * 0.08).toFixed(3)})`);
      glow.addColorStop(0.55, 'rgba(20, 82, 132, 0.12)');
      glow.addColorStop(1, 'rgba(9, 17, 31, 0)');
    } else {
      glow.addColorStop(0, `rgba(0, 125, 168, ${(0.18 + hoverBoost * 0.06).toFixed(3)})`);
      glow.addColorStop(0.55, 'rgba(0, 125, 168, 0.06)');
      glow.addColorStop(1, 'rgba(220, 232, 242, 0)');
    }
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, w, h);

    // Subtle faded technical dot matrix centered around stack
    drawBackgroundGrid(w, h, cx, cy, isDark);

    // Grounded contact shadow ellipse under bottom plate
    const shadowY = baseCy + s * 0.64;
    const shadowGrad = ctx.createRadialGradient(cx, shadowY, 0, cx, shadowY, s * 0.85);
    shadowGrad.addColorStop(
      0,
      isDark ? 'rgba(2, 8, 18, 0.52)' : 'rgba(9, 17, 31, 0.16)'
    );
    shadowGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.save();
    ctx.translate(cx, shadowY);
    ctx.scale(1, 0.34);
    ctx.beginPath();
    ctx.arc(0, 0, s * 0.85, 0, Math.PI * 2);
    ctx.fillStyle = shadowGrad;
    ctx.fill();
    ctx.restore();

    const lw = Math.max(1.2, dpr * 1.15);
    const strokeMuted = isDark ? 'rgba(186, 224, 248, 0.24)' : 'rgba(9, 17, 31, 0.2)';
    const strokeCyan = isDark ? 'rgba(53, 201, 255, 0.92)' : 'rgba(0, 125, 168, 0.92)';
    const strokeSoftCyan = isDark ? 'rgba(53, 201, 255, 0.42)' : 'rgba(0, 125, 168, 0.38)';
    const thickness = 0.075;

    // Subtle corner guide beams connecting top to bottom layer
    const cornerCoords = [
      [-half, -half],
      [half, -half],
      [half, half],
      [-half, half],
    ];

    cornerCoords.forEach(([px, pz], idx) => {
      const top = project(px, layers[layers.length - 1].y, pz, cx, cy, s, angle);
      const bot = project(px, layers[0].y, pz, cx, cy, s, angle);
      ctx.beginPath();
      ctx.setLineDash([dpr * 3, dpr * 4]);
      ctx.lineWidth = lw * 0.8;
      ctx.strokeStyle = idx % 2 === 0 ? strokeSoftCyan : strokeMuted;
      ctx.moveTo(top.x, top.y);
      ctx.lineTo(bot.x, bot.y);
      ctx.stroke();
      ctx.setLineDash([]);

      // Traveling data pulse dot along opposing vertical pillars
      if (!prefersReduced && idx % 2 === 0) {
        const pT = (Math.sin(time * 1.4 + idx * 1.5) + 1) * 0.5;
        const pulseX = top.x + (bot.x - top.x) * pT;
        const pulseY = top.y + (bot.y - top.y) * pT;
        ctx.beginPath();
        ctx.arc(pulseX, pulseY, dpr * 2.4, 0, Math.PI * 2);
        ctx.fillStyle = strokeCyan;
        ctx.fill();
      }
    });

    // Draw plates bottom-to-top with thickness, gradient glass fill, internal sub-grid, and crisp rim
    layers.forEach((layer, idx) => {
      const spread = hoverBoost * (idx - 1) * 0.14;
      const ly = layer.y + spread;

      const topCorners = [
        project(-half, ly, -half, cx, cy, s, angle),
        project(half, ly, -half, cx, cy, s, angle),
        project(half, ly, half, cx, cy, s, angle),
        project(-half, ly, half, cx, cy, s, angle),
      ];
      const botCorners = [
        project(-half, ly - thickness, -half, cx, cy, s, angle),
        project(half, ly - thickness, -half, cx, cy, s, angle),
        project(half, ly - thickness, half, cx, cy, s, angle),
        project(-half, ly - thickness, half, cx, cy, s, angle),
      ];

      // Draw extruded slab side faces facing camera (edges with highest avg z)
      const edges = [0, 1, 2, 3].map((i) => {
        const next = (i + 1) % 4;
        return {
          i,
          next,
          avgZ: (topCorners[i].z + topCorners[next].z) * 0.5,
        };
      });
      edges.sort((a, b) => a.avgZ - b.avgZ);

      edges.forEach((edge) => {
        if (edge.avgZ < -0.05) return;
        const { i, next } = edge;
        ctx.beginPath();
        ctx.moveTo(topCorners[i].x, topCorners[i].y);
        ctx.lineTo(topCorners[next].x, topCorners[next].y);
        ctx.lineTo(botCorners[next].x, botCorners[next].y);
        ctx.lineTo(botCorners[i].x, botCorners[i].y);
        ctx.closePath();
        ctx.fillStyle = layer.accent
          ? isDark
            ? 'rgba(53, 201, 255, 0.24)'
            : 'rgba(0, 125, 168, 0.24)'
          : isDark
            ? 'rgba(20, 38, 60, 0.72)'
            : 'rgba(170, 196, 214, 0.55)';
        ctx.fill();
        ctx.lineWidth = lw * 0.75;
        ctx.strokeStyle = layer.accent ? strokeSoftCyan : strokeMuted;
        ctx.stroke();
      });

      // Top face glass gradient
      const minY = Math.min(...topCorners.map((p) => p.y));
      const maxY = Math.max(...topCorners.map((p) => p.y));
      const faceGrad = ctx.createLinearGradient(cx, minY, cx, maxY);
      if (layer.accent) {
        faceGrad.addColorStop(
          0,
          isDark ? 'rgba(53, 201, 255, 0.34)' : 'rgba(0, 125, 168, 0.3)'
        );
        faceGrad.addColorStop(
          1,
          isDark ? 'rgba(17, 56, 86, 0.26)' : 'rgba(0, 125, 168, 0.1)'
        );
      } else {
        faceGrad.addColorStop(
          0,
          isDark ? 'rgba(42, 68, 98, 0.55)' : 'rgba(248, 252, 255, 0.85)'
        );
        faceGrad.addColorStop(
          1,
          isDark ? 'rgba(16, 30, 48, 0.62)' : 'rgba(206, 224, 238, 0.7)'
        );
      }

      ctx.beginPath();
      ctx.moveTo(topCorners[0].x, topCorners[0].y);
      for (let i = 1; i < 4; i++) ctx.lineTo(topCorners[i].x, topCorners[i].y);
      ctx.closePath();
      ctx.fillStyle = faceGrad;
      ctx.fill();

      // Internal architectural cross-grid lines on each plate
      ctx.lineWidth = Math.max(0.8, lw * 0.6);
      ctx.strokeStyle = layer.accent
        ? isDark
          ? 'rgba(53, 201, 255, 0.35)'
          : 'rgba(0, 125, 168, 0.28)'
        : isDark
          ? 'rgba(186, 224, 248, 0.1)'
          : 'rgba(9, 17, 31, 0.08)';

      const subdivisions = [-0.22, 0.22];
      subdivisions.forEach((sub) => {
        const a1 = project(sub, ly, -half, cx, cy, s, angle);
        const a2 = project(sub, ly, half, cx, cy, s, angle);
        ctx.beginPath();
        ctx.moveTo(a1.x, a1.y);
        ctx.lineTo(a2.x, a2.y);
        ctx.stroke();

        const b1 = project(-half, ly, sub, cx, cy, s, angle);
        const b2 = project(half, ly, sub, cx, cy, s, angle);
        ctx.beginPath();
        ctx.moveTo(b1.x, b1.y);
        ctx.lineTo(b2.x, b2.y);
        ctx.stroke();
      });

      // Outer luminous rim stroke
      ctx.save();
      if (layer.accent && isDark) {
        ctx.shadowColor = 'rgba(53, 201, 255, 0.55)';
        ctx.shadowBlur = dpr * 10;
      }
      ctx.beginPath();
      ctx.moveTo(topCorners[0].x, topCorners[0].y);
      for (let i = 1; i < 4; i++) ctx.lineTo(topCorners[i].x, topCorners[i].y);
      ctx.closePath();
      ctx.lineWidth = layer.accent ? lw * 1.45 : lw;
      ctx.strokeStyle = layer.accent ? strokeCyan : strokeMuted;
      ctx.stroke();
      ctx.restore();

      // Corner anchor nodes
      topCorners.forEach((pt) => {
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, layer.accent ? dpr * 2.1 : dpr * 1.45, 0, Math.PI * 2);
        ctx.fillStyle = layer.accent ? strokeCyan : strokeMuted;
        ctx.fill();
      });

      // Small glowing center core node on the active DAO layer
      if (layer.accent) {
        const center = project(0, ly, 0, cx, cy, s, angle);
        ctx.beginPath();
        ctx.arc(center.x, center.y, dpr * 3.1, 0, Math.PI * 2);
        ctx.fillStyle = strokeCyan;
        ctx.fill();
      }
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
