// Deterministic Cinema Atmosphere Engine for HyperFrames (ZERO Math.random / Date.now!)
// Pure function of timeline time t so every seek & rendered frame is bit-for-bit identical.
(function () {
  function makeRng(seed) {
    let a = seed >>> 0;
    return function () {
      a = (a + 0x6d2b79f5) >>> 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function hexToRgb(hex) {
    const h = hex.replace("#", "");
    return [
      parseInt(h.slice(0, 2), 16),
      parseInt(h.slice(2, 4), 16),
      parseInt(h.slice(4, 6), 16),
    ];
  }

  // Pre-build deterministic particle tables once per seed for lightning-fast frame rendering
  const cache = new Map();
  function getSeedData(seed) {
    if (cache.has(seed)) return cache.get(seed);
    const rng = makeRng(seed);

    const dust = Array.from({ length: 72 }, () => ({
      x: rng() * 1080,
      y: rng() * 1920,
      r: 1.6 + rng() * 4.4,
      vx: -14 + rng() * 28,
      vy: -28 - rng() * 34,
      phase: rng() * Math.PI * 2,
      freq: 0.9 + rng() * 1.6,
      alpha: 0.22 + rng() * 0.58,
      glow: rng() > 0.55,
    }));

    const leaves = Array.from({ length: 18 }, () => ({
      x: rng() * 1300 - 110,
      y: rng() * 1800,
      size: 11 + rng() * 14,
      vx: 75 + rng() * 115,
      vy: 28 + rng() * 48,
      rot: rng() * Math.PI * 2,
      vrot: (rng() - 0.5) * 2.4,
      swayAmp: 22 + rng() * 36,
      swayFreq: 1.1 + rng() * 1.4,
      phase: rng() * Math.PI * 2,
      tone: rng(),
    }));

    const rain = Array.from({ length: 120 }, () => ({
      x: rng() * 1360 - 140,
      y: rng() * 2200,
      len: 28 + rng() * 54,
      speed: 780 + rng() * 420,
      alpha: 0.1 + rng() * 0.22,
      width: 0.9 + rng() * 1.1,
    }));

    const windRibbons = Array.from({ length: 8 }, (_, i) => ({
      yBase: 260 + i * 185 + (rng() - 0.5) * 90,
      speed: 220 + rng() * 160,
      len: 260 + rng() * 320,
      amp: 14 + rng() * 22,
      phase: rng() * Math.PI * 2,
      alpha: 0.08 + rng() * 0.11,
      xOffset: rng() * 1600,
    }));

    const rays = Array.from({ length: 5 }, (_, i) => ({
      angle: -0.22 + i * 0.12 + (rng() - 0.5) * 0.04,
      width: 120 + rng() * 170,
      alpha: 0.055 + rng() * 0.075,
      phase: rng() * Math.PI * 2,
      speed: 0.35 + rng() * 0.35,
    }));

    // Static organic gouache grain specks (drawn cleanly in deterministic clusters)
    const grain = Array.from({ length: 340 }, () => ({
      x: rng() * 1080,
      y: rng() * 1920,
      r: 0.8 + rng() * 1.6,
      light: rng() > 0.5,
      a: 0.025 + rng() * 0.035,
    }));

    const data = { dust, leaves, rain, windRibbons, rays, grain };
    cache.set(seed, data);
    return data;
  }

  function draw(canvas, t, cfg) {
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const W = 1080;
    const H = 1920;
    ctx.clearRect(0, 0, W, H);

    const data = getSeedData(cfg.seed || 1511);

    // 1. Volumetric light rays (seamless feathered god-rays with ZERO flat top cutoff!)
    if (cfg.rays) {
      const originX = cfg.rays.originX ?? 540;
      const originY = cfg.rays.originY ?? 220;
      const [r, g, b] = hexToRgb(cfg.rays.color || "#D8B36A");
      const intensity = cfg.rays.intensity ?? 1.0;

      ctx.save();
      ctx.globalCompositeOperation = "screen";
      // Soft radial bloom right at the light origin so beams emerge organically from glowing light
      const coreR = 260;
      const coreGrad = ctx.createRadialGradient(originX, originY, 0, originX, originY, coreR);
      coreGrad.addColorStop(0, `rgba(${r},${g},${b},${(0.24 * intensity).toFixed(4)})`);
      coreGrad.addColorStop(0.5, `rgba(${r},${g},${b},${(0.08 * intensity).toFixed(4)})`);
      coreGrad.addColorStop(1, `rgba(${r},${g},${b},0)`);
      ctx.fillStyle = coreGrad;
      ctx.beginPath();
      ctx.arc(originX, originY, coreR, 0, Math.PI * 2);
      ctx.fill();

      for (const ray of data.rays) {
        const sway = Math.sin(t * ray.speed + ray.phase) * 0.045;
        const a = ray.angle + sway;
        const pulse = 0.72 + 0.28 * Math.sin(t * (ray.speed * 1.4) + ray.phase);
        const alpha = ray.alpha * intensity * pulse * 0.85;
        const len = 1750;
        const halfW = ray.width * (0.9 + 0.15 * pulse);

        ctx.save();
        ctx.translate(originX, originY);
        ctx.rotate(a);
        const grad = ctx.createLinearGradient(0, -140, 0, len);
        grad.addColorStop(0, `rgba(${r},${g},${b},0)`);
        grad.addColorStop(0.14, `rgba(${r},${g},${b},${(alpha * 1.15).toFixed(4)})`);
        grad.addColorStop(0.52, `rgba(${r},${g},${b},${(alpha * 0.55).toFixed(4)})`);
        grad.addColorStop(1, `rgba(${r},${g},${b},0)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.moveTo(-halfW * 0.08, -140);
        ctx.lineTo(halfW * 0.08, -140);
        ctx.lineTo(halfW * 1.35, len);
        ctx.lineTo(-halfW * 1.35, len);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }
      ctx.restore();
    }

    // 2. Soft moving cloud/atmosphere shadow veil
    if (cfg.shadowDrift) {
      const sAlpha = cfg.shadowDrift.alpha ?? 0.16;
      const shift = ((t * (cfg.shadowDrift.speed ?? 48)) % 1800) - 400;
      const grad = ctx.createLinearGradient(shift - 380, 0, shift + 480, 720);
      grad.addColorStop(0, "rgba(32,33,36,0)");
      grad.addColorStop(0.5, `rgba(32,33,36,${sAlpha.toFixed(3)})`);
      grad.addColorStop(1, "rgba(32,33,36,0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);
    }

    // 3. Wind ribbons
    if (cfg.wind) {
      const [r, g, b] = hexToRgb(cfg.wind.color || "#F8F5F0");
      const strength = cfg.wind.intensity ?? 1.0;
      const dir = cfg.wind.dir ?? 1;
      ctx.save();
      ctx.lineCap = "round";
      for (const w of data.windRibbons) {
        const travel = (w.xOffset + t * w.speed * dir) % 1680;
        const x0 = dir > 0 ? travel - 360 : 1440 - ((w.xOffset + t * w.speed) % 1680);
        const y0 = w.yBase + Math.sin(t * 0.9 + w.phase) * w.amp;
        const grad = ctx.createLinearGradient(x0, y0, x0 + w.len, y0);
        grad.addColorStop(0, `rgba(${r},${g},${b},0)`);
        grad.addColorStop(0.5, `rgba(${r},${g},${b},${(w.alpha * strength).toFixed(3)})`);
        grad.addColorStop(1, `rgba(${r},${g},${b},0)`);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.bezierCurveTo(
          x0 + w.len * 0.33,
          y0 - w.amp * Math.sin(t * 1.2 + w.phase),
          x0 + w.len * 0.66,
          y0 + w.amp * Math.cos(t * 1.1 + w.phase),
          x0 + w.len,
          y0 + 6,
        );
        ctx.stroke();
      }
      ctx.restore();
    }

    // 4. Drifting olive leaves
    if (cfg.leaves) {
      const count = Math.min(data.leaves.length, cfg.leaves.count ?? 12);
      const c1 = cfg.leaves.color || "#A7B7A2";
      const c2 = cfg.leaves.altColor || "#77716B";
      const windDir = cfg.leaves.dir ?? 1;
      const speedMul = cfg.leaves.speed ?? 1.0;
      const alphaMul = cfg.leaves.alpha ?? 0.72;

      ctx.save();
      for (let i = 0; i < count; i++) {
        const lf = data.leaves[i];
        const rawX = lf.x + t * lf.vx * speedMul * windDir;
        const x = ((rawX % 1360) + 1360) % 1360 - 140;
        const rawY = lf.y + t * lf.vy * speedMul + Math.sin(t * lf.swayFreq + lf.phase) * lf.swayAmp;
        const y = ((rawY % 2040) + 2040) % 2040 - 60;
        const rot = lf.rot + t * lf.vrot;
        const scaleY = 0.45 + 0.55 * Math.abs(Math.cos(t * 1.7 + lf.phase));

        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(rot);
        ctx.scale(1, scaleY);
        ctx.globalAlpha = alphaMul;
        ctx.fillStyle = lf.tone > 0.45 ? c1 : c2;
        ctx.beginPath();
        ctx.moveTo(-lf.size, 0);
        ctx.quadraticCurveTo(0, -lf.size * 0.48, lf.size, 0);
        ctx.quadraticCurveTo(0, lf.size * 0.48, -lf.size, 0);
        ctx.fill();
        ctx.restore();
      }
      ctx.restore();
    }

    // 5. Soft diagonal light rain
    if (cfg.rain && cfg.rain.intensity > 0.01) {
      const intensity = cfg.rain.intensity;
      const [r, g, b] = hexToRgb(cfg.rain.color || "#D6E2E8");
      const slant = cfg.rain.slant ?? -0.18;
      ctx.save();
      ctx.lineCap = "round";
      for (const drop of data.rain) {
        const y = ((drop.y + t * drop.speed) % 2200) - 140;
        const x = ((drop.x + t * drop.speed * slant) % 1360 + 1360) % 1360 - 140;
        ctx.strokeStyle = `rgba(${r},${g},${b},${(drop.alpha * intensity).toFixed(3)})`;
        ctx.lineWidth = drop.width;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x + drop.len * slant, y + drop.len);
        ctx.stroke();
      }
      ctx.restore();
    }

    // 6. Floating dust motes / radiant golden embrace particles
    if (cfg.dust) {
      const count = Math.min(data.dust.length, cfg.dust.count ?? 40);
      const [r, g, b] = hexToRgb(cfg.dust.color || "#D8B36A");
      const intensity = cfg.dust.intensity ?? 1.0;
      const speedMul = cfg.dust.speed ?? 1.0;
      const sizeMul = cfg.dust.size ?? 1.0;
      const riseBias = cfg.dust.riseBias ?? 1.0;

      ctx.save();
      ctx.globalCompositeOperation = "screen";
      for (let i = 0; i < count; i++) {
        const p = data.dust[i];
        const x =
          (((p.x + t * p.vx * speedMul + Math.sin(t * p.freq + p.phase) * 18) % (W + 80)) +
            (W + 80)) %
            (W + 80) -
          40;
        const y =
          (((p.y + t * p.vy * speedMul * riseBias) % (H + 80)) + (H + 80)) % (H + 80) - 40;
        const twinkle = 0.45 + 0.55 * Math.sin(t * p.freq * 1.5 + p.phase);
        const alpha = Math.min(1, p.alpha * twinkle * intensity);
        const rad = p.r * sizeMul;

        if (p.glow) {
          const gr = ctx.createRadialGradient(x, y, 0, x, y, rad * 4.2);
          gr.addColorStop(0, `rgba(${r},${g},${b},${(alpha * 0.95).toFixed(3)})`);
          gr.addColorStop(0.35, `rgba(${r},${g},${b},${(alpha * 0.35).toFixed(3)})`);
          gr.addColorStop(1, `rgba(${r},${g},${b},0)`);
          ctx.fillStyle = gr;
          ctx.beginPath();
          ctx.arc(x, y, rad * 4.2, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = `rgba(${r},${g},${b},${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(x, y, rad, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.restore();
    }

    // 7. Subtle warm gouache / film grain specks (gives organic editorial texture)
    if (cfg.grain !== false) {
      ctx.save();
      for (const g of data.grain) {
        ctx.fillStyle = g.light
          ? `rgba(255,253,249,${g.a.toFixed(3)})`
          : `rgba(32,33,36,${g.a.toFixed(3)})`;
        ctx.fillRect(g.x, g.y, g.r, g.r);
      }
      ctx.restore();
    }
  }

  window.ProdigalAtmosphere = { draw };
})();
