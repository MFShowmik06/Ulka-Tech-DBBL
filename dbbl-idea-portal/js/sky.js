/* ═══════════════════════════════════════════════════════════════
   DBBL Idea Portal — Seamless Animated Morning Sky Canvas
   Respects prefers-reduced-motion; soft pastel atmospheric clouds
   ═══════════════════════════════════════════════════════════════ */

(function () {
  const canvas = document.getElementById('skyCanvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let width = 0;
  let height = 0;

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }

  window.addEventListener('resize', resize);
  resize();

  const clouds = Array.from({ length: 14 }, (_, i) => ({
    x: (i / 14) * window.innerWidth * 1.4 - 200,
    y: Math.random() * (window.innerHeight * 0.72) + 20,
    scale: 0.7 + Math.random() * 1.3,
    speed: 0.12 + Math.random() * 0.22,
    alpha: 0.16 + Math.random() * 0.22,
    puffs: 3 + Math.floor(Math.random() * 3)
  }));

  function drawCloud(c) {
    ctx.save();
    ctx.translate(c.x, c.y);
    ctx.scale(c.scale, c.scale);

    for (let i = 0; i < c.puffs; i++) {
      const ox = (i - c.puffs / 2) * 58;
      const oy = Math.sin(i * 1.3) * 14;
      const r = 68 + (i % 2) * 24;

      const grad = ctx.createRadialGradient(ox, oy - 8, 8, ox, oy, r);
      grad.addColorStop(0, `rgba(255, 255, 255, ${c.alpha})`);
      grad.addColorStop(0.55, `rgba(248, 252, 255, ${c.alpha * 0.55})`);
      grad.addColorStop(1, 'rgba(255, 255, 255, 0)');

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(ox, oy, r, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }

  function render() {
    ctx.clearRect(0, 0, width, height);

    for (const c of clouds) {
      drawCloud(c);
      if (!reducedMotion) {
        c.x += c.speed;
        if (c.x - 240 * c.scale > width) {
          c.x = -260 * c.scale;
          c.y = Math.random() * (height * 0.72) + 20;
        }
      }
    }

    if (!reducedMotion) {
      requestAnimationFrame(render);
    }
  }

  render();
})();
