// Deterministic Cinema Atmosphere Engine V2 for HyperFrames (ZERO Math.random / Date.now!)
// Adds organic rain puddle ripples, layered bokeh flares, feathered god-rays, wind ribbons, olive leaves & gouache grain.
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

  const cache = new Map();
  function getSeedData(seed) {
    if (cache.has(seed)) return cache.get(seed);
    const rng = makeRng(seed);

    const dust = Array.from({ length: 84 }, () => ({
      x: rng() * 1080,
      y: rng() * 1920,
      r: 1.5 + rng() * 4.8,
      vx: -16 + rng() * 32,
      vy: -24 - rng() * 38,
      phase: rng() * Math.PI * 2,
      freq: 0.85 + rng() * 1.65,
      alpha: 0.2 + rng() * 0.62,
      glow: rng() > 0.48,
    }));

    const leaves = Array.from({ length: 22 }, () => ({
      x: rng() * 1340 - 130,
      y: rng() * 1820,
      size: 10 + rng() * 14,
      vx: 72 + rng() * 118,
      vy: 24 + rng() * 48,
      rot: rng() * Math.PI * 2,
      vrot: (rng() - 0.5) * 2.6,
      swayAmp: 22 + rng() * 38,
      swayFreq: 1.0 + rng() * 1.5,
      phase: rng() * Math.PI * 2,
      tone: rng(),
    }));

    const rain = Array.from({ length: 145 }, () => ({
      x: rng() * 1380 - 150,
      y: rng() * 2200,
      len: 30 + rng() * 58,
      speed: 820 + rng() * 440,
      alpha: 0.09 + rng() * 0.22,
      width: 0.85 + rng() * 1.15,
    }));

    const ripples = Array.from({ length: 14 }, () => ({
      x: 160 + rng() * 760,
      y: 1060 + rng() * 220,
      period: 1.4 + rng() * 1.4,
      offset: rng() * 3.0,
      maxR: 18 + rng() * 26,
    }));

    const windRibbons = Array.from({ length: 9 }, (_, i) => ({
      yBase: 250 + i * 175 + (rng() - 0.5) * 80,
      speed: 230 + rng() * 170,
      len: 280 + rng() * 340,
      amp: 14 + rng() * 22,
      phase: rng() * Math.PI * 2,
      alpha: 0.075 + rng() * 0.11,
      xOffset: rng() * 1600,
    }));

    const rays = Array.from({ length: 6 }, (_, i) => ({
      angle: -0.26 + i * 0.105 + (rng() - 0.5) * 0.035,
      width: 110 + rng() * 165,
      alpha: 0.05 + rng() * 0.07,
      phase: rng() * Math.PI * 2,
      speed: 0.32 + rng() * 0.34,
    }));

    const grain = Array.from({ length: 420 }, () => ({
      x: rng() * 1080,
      y: rng() * 1920,
      r: 0.8 + rng() * 1.7,
      light: rng() > 0.5,
      a: 0.024 + rng() * 0.038,
    }));

    const data = { dust, leaves, rain, ripples, windRibbons, rays, grain };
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
    const data = getSeedData(cfg.seed || 2026);

    // 1. Seamless feathered volumetric light rays + soft radial sun/lamp bloom
    if (cfg.rays) {
      const originX = cfg.rays.originX ?? 540;
      const originY = cfg.rays.originY ?? 480;
      const [r, g, b] = hexToRgb(cfg.rays.color || "#D8B36A");
      const intensity = cfg.rays.intensity ?? 1.0;

      ctx.save();
      ctx.globalCompositeOperation = "screen";
      const coreR = cfg.rays.bloomRadius ?? 280;
      const coreGrad = ctx.createRadialGradient(originX, originY, 0, originX, originY, coreR);
      coreGrad.addColorStop(0, `rgba(${r},${g},${b},${(0.24 * intensity).toFixed(4)})`);
      coreGrad.addColorStop(0.48, `rgba(${r},${g},${b},${(0.085 * intensity).toFixed(4)})`);
      coreGrad.addColorStop(1, `rgba(${r},${g},${b},0)`);
      ctx.fillStyle = coreGrad;
      ctx.beginPath();
      ctx.arc(originX, originY, coreR, 0, Math.PI * 2);
      ctx.fill();

      for (const ray of data.rays) {
        const sway = Math.sin(t * ray.speed + ray.phase) * 0.045;
        const a = ray.angle + sway;
        const pulse = 0.72 + 0.28 * Math.sin(t * (ray.speed * 1.35) + ray.phase);
        const alpha = ray.alpha * intensity * pulse * 0.85;
        const len = 1750;
        const halfW = ray.width * (0.9 + 0.14 * pulse);

        ctx.save();
        ctx.translate(originX, originY);
        ctx.rotate(a);
        const grad = ctx.createLinearGradient(0, -140, 0, len);
        grad.addColorStop(0, `rgba(${r},${g},${b},0)`);
        grad.addColorStop(0.15, `rgba(${r},${g},${b},${(alpha * 1.12).toFixed(4)})`);
        grad.addColorStop(0.55, `rgba(${r},${g},${b},${(alpha * 0.5).toFixed(4)})`);
        grad.addColorStop(1, `rgba(${r},${g},${b},0)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.moveTo(-halfW * 0.07, -140);
        ctx.lineTo(halfW * 0.07, -140);
        ctx.lineTo(halfW * 1.38, len);
        ctx.lineTo(-halfW * 1.38, len);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }
      ctx.restore();
    }

    // 2. Soft drifting atmospheric cloud shadow curtain
    if (cfg.shadowDrift) {
      const sAlpha = cfg.shadowDrift.alpha ?? 0.16;
      const shift = ((t * (cfg.shadowDrift.speed ?? 48)) % 1850) - 420;
      const grad = ctx.createLinearGradient(shift - 400, 0, shift + 520, 760);
      grad.addColorStop(0, "rgba(24,28,34,0)");
      grad.addColorStop(0.5, `rgba(24,28,34,${sAlpha.toFixed(3)})`);
      grad.addColorStop(1, "rgba(24,28,34,0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);
    }

    // 3. Curling organic wind ribbons
    if (cfg.wind) {
      const [r, g, b] = hexToRgb(cfg.wind.color || "#F8F5F0");
      const strength = cfg.wind.intensity ?? 1.0;
      const dir = cfg.wind.dir ?? 1;
      ctx.save();
      ctx.lineCap = "round";
      for (const w of data.windRibbons) {
        const travel = (w.xOffset + t * w.speed * dir) % 1720;
        const x0 = dir > 0 ? travel - 380 : 1460 - ((w.xOffset + t * w.speed) % 1720);
        const y0 = w.yBase + Math.sin(t * 0.9 + w.phase) * w.amp;
        const grad = ctx.createLinearGradient(x0, y0, x0 + w.len, y0);
        grad.addColorStop(0, `rgba(${r},${g},${b},0)`);
        grad.addColorStop(0.5, `rgba(${r},${g},${b},${(w.alpha * strength).toFixed(3)})`);
        grad.addColorStop(1, `rgba(${r},${g},${b},0)`);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.bezierCurveTo(
          x0 + w.len * 0.33,
          y0 - w.amp * Math.sin(t * 1.2 + w.phase),
          x0 + w.len * 0.66,
          y0 + w.amp * Math.cos(t * 1.1 + w.phase),
          x0 + w.len,
          y0 + 7,
        );
        ctx.stroke();
      }
      ctx.restore();
    }

    // 4. Tumbling olive leaves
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
        const scaleY = 0.42 + 0.58 * Math.abs(Math.cos(t * 1.75 + lf.phase));

        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(rot);
        ctx.scale(1, scaleY);
        ctx.globalAlpha = alphaMul;
        ctx.fillStyle = lf.tone > 0.45 ? c1 : c2;
        ctx.beginPath();
        ctx.moveTo(-lf.size, 0);
        ctx.quadraticCurveTo(0, -lf.size * 0.46, lf.size, 0);
        ctx.quadraticCurveTo(0, lf.size * 0.46, -lf.size, 0);
        ctx.fill();
        ctx.restore();
      }
      ctx.restore();
    }

    // 5. Soft diagonal light rain + expanding ground puddle ripples!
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

      if (cfg.rain.ripples) {
        for (const rp of data.ripples) {
          const prog = ((t + rp.offset) % rp.period) / rp.period;
          const rad = 3 + prog * rp.maxR;
          const alpha = (1 - prog) * 0.24 * intensity;
          ctx.strokeStyle = `rgba(${r},${g},${b},${alpha.toFixed(3)})`;
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.ellipse(rp.x, rp.y, rad, rad * 0.28, 0, 0, Math.PI * 2);
          ctx.stroke();
        }
      }
      ctx.restore();
    }

    // 6. Floating sunlit dust motes / ascending golden embrace bokeh
    if (cfg.dust) {
      const count = Math.min(data.dust.length, cfg.dust.count ?? 44);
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
          (((p.x + t * p.vx * speedMul + Math.sin(t * p.freq + p.phase) * 20) % (W + 80)) +
            (W + 80)) %
            (W + 80) -
          40;
        const y =
          (((p.y + t * p.vy * speedMul * riseBias) % (H + 80)) + (H + 80)) % (H + 80) - 40;
        const twinkle = 0.42 + 0.58 * Math.sin(t * p.freq * 1.55 + p.phase);
        const alpha = Math.min(1, p.alpha * twinkle * intensity);
        const rad = p.r * sizeMul;

        if (p.glow) {
          const gr = ctx.createRadialGradient(x, y, 0, x, y, rad * 4.5);
          gr.addColorStop(0, `rgba(${r},${g},${b},${(alpha * 0.96).toFixed(3)})`);
          gr.addColorStop(0.32, `rgba(${r},${g},${b},${(alpha * 0.36).toFixed(3)})`);
          gr.addColorStop(1, `rgba(${r},${g},${b},0)`);
          ctx.fillStyle = gr;
          ctx.beginPath();
          ctx.arc(x, y, rad * 4.5, 0, Math.PI * 2);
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

    // 7. Subtle organic gouache paper grain specks
    if (cfg.grain !== false) {
      ctx.save();
      for (const g of data.grain) {
        ctx.fillStyle = g.light
          ? `rgba(255,253,249,${g.a.toFixed(3)})`
          : `rgba(24,27,32,${g.a.toFixed(3)})`;
        ctx.fillRect(g.x, g.y, g.r, g.r);
      }
      ctx.restore();
    }
  }

  window.ProdigalAtmosphere = { draw };
})();
