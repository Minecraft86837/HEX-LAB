/* 独立粒子脚本：与 Telegram 涂鸦底图（CSS background）完全分开。
   跟随行为恢复为此前版本：鼠标经过时，感应范围内的粒子被拉向鼠标并连线成网。
   普通脚本而非 ES 模块，直接双击 index.html 时也能运行。 */
(() => {
  'use strict';
  const canvas = document.getElementById('particles');
  const ctx = canvas && canvas.getContext('2d');
  if (!ctx) return;
  const reduceQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = window.matchMedia('(pointer: fine)');
  let width = 0, height = 0, left = 0, top = 0, frame = null, previousTime = null, resizeTimer;
  let stopped = reduceQuery.matches;
  let points = [];
  let pointerX = null, pointerY = null;

  // 以下参数恢复为之前“提亮版”的跟随效果（鼠标范围、速度、连线规则与原版一致）。
  const maxDesktop = 160;
  const linkRadius = 105;       // 粒子之间连线半径
  const mouseRadius = 190;      // 鼠标感应半径（原版）
  const followRate = 1.8;       // 鼠标牵引速度（原版）
  const innerHold = 0.3;        // 内圈粒子停止向内聚拢的比例（原版）
  // 颜色：沿用原站青绿 (0,205,205)；亮度系数整体下调 40%（原版 ×0.6）。
  const RGB = '0,205,205';
  const COLOR_INTENSITY = 0.6;

  const links = Array.from({ length: 6 }, () => []);
  const mouseLinks = Array.from({ length: 6 }, () => []);

  function resize() {
    const oldW = width, oldH = height;
    left = window.scrollX; top = window.scrollY;
    width = window.innerWidth; height = window.innerHeight;
    const ratio = Math.min(window.devicePixelRatio || 1, 1.25);
    canvas.width = Math.round(width * ratio); canvas.height = Math.round(height * ratio);
    canvas.style.width = width + 'px'; canvas.style.height = height + 'px';
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    const small = width < 700 || !finePointer.matches;
    const count = small ? 30 : Math.min(maxDesktop, Math.max(99, Math.round(width * height / 13000)));
    if (oldW && oldH && points.length === count) {
      for (const p of points) { p.x *= width / oldW; p.y *= height / oldH; }
    } else {
      // 分格随机初始化，保证鼠标附近不会大片空置。
      const columns = Math.ceil(Math.sqrt(count * width / height));
      const rows = Math.ceil(count / columns);
      points = Array.from({ length: count }, (_, i) => ({
        x: ((i % columns) + .15 + Math.random() * .7) * width / columns,
        y: (Math.floor(i / columns) + .15 + Math.random() * .7) * height / rows,
        vx: (Math.random() - .5) * 55, vy: (Math.random() - .5) * 55
      }));
    }
    canvas.dataset.particleCount = String(count);
  }

  function addLine(list, p, q, strength) {
    const i = Math.min(5, Math.max(0, Math.floor(strength * 6)));
    list[i].push(p.x, p.y, q.x, q.y);
  }

  function paintLines(list, isPointer) {
    ctx.lineWidth = isPointer ? 1.05 : .7;
    for (let i = 0; i < list.length; i++) {
      const seg = list[i];
      if (!seg.length) continue;
      // 原版透明度分布 ×0.6（颜色浓度降低 40%），空间分布与亮度梯度不变。
      const alpha = (isPointer ? .24 + i * .115 : .10 + i * .07) * COLOR_INTENSITY;
      ctx.strokeStyle = `rgba(${RGB},${alpha.toFixed(3)})`;
      ctx.beginPath();
      for (let j = 0; j < seg.length; j += 4) {
        ctx.moveTo(seg[j], seg[j + 1]); ctx.lineTo(seg[j + 2], seg[j + 3]);
      }
      ctx.stroke();
    }
  }

  function draw(time) {
    frame = null;
    if (stopped || document.hidden) return;
    const elapsed = previousTime === null ? 1 / 60 : Math.min((time - previousTime) / 1000, .04);
    previousTime = time;
    const linkLimit = linkRadius * linkRadius, mouseLimit = mouseRadius * mouseRadius;
    for (const list of links) list.length = 0;
    for (const list of mouseLinks) list.length = 0;
    ctx.clearRect(0, 0, width, height);

    for (const p of points) {
      p.x += p.vx * elapsed; p.y += p.vy * elapsed;
      if (p.x < 0 || p.x > width) { p.vx *= -1; p.x = Math.max(0, Math.min(width, p.x)); }
      if (p.y < 0 || p.y > height) { p.vy *= -1; p.y = Math.max(0, Math.min(height, p.y)); }
      if (pointerX !== null) {
        const dx = pointerX - p.x, dy = pointerY - p.y, d = dx * dx + dy * dy;
        if (d < mouseLimit) {
          // 原版跟随：外圈向内牵引，内圈保持（像松绳一样跟着鼠标走）。
          if (d > mouseLimit * innerHold) {
            const pull = 1 - Math.exp(-followRate * elapsed);
            p.x += dx * pull; p.y += dy * pull;
          }
          // 鼠标线单独入档：与鼠标位置成对写入。
          const mi = Math.min(5, Math.max(0, Math.floor((1 - d / mouseLimit) * 6)));
          mouseLinks[mi].push(p.x, p.y, pointerX, pointerY);
        }
      }
    }
    // 粒子间连线：只连 105px 内相近粒子，形成线网。
    for (let i = 0; i < points.length; i++) {
      const p = points[i];
      for (let j = i + 1; j < points.length; j++) {
        const q = points[j], dx = p.x - q.x, dy = p.y - q.y, d = dx * dx + dy * dy;
        if (d < linkLimit) addLine(links, p, q, 1 - d / linkLimit);
      }
    }
    paintLines(links, false); paintLines(mouseLinks, true);
    ctx.fillStyle = `rgba(${RGB},${(.8 * COLOR_INTENSITY).toFixed(3)})`;
    for (const p of points) ctx.fillRect(p.x - .75, p.y - .75, 1.5, 1.5);
    schedule();
  }

  function schedule() {
    if (frame === null && !stopped && !document.hidden) frame = window.requestAnimationFrame(draw);
  }
  function stop() {
    if (frame !== null) window.cancelAnimationFrame(frame);
    frame = null; previousTime = null;
  }
  const clearPointer = () => { pointerX = null; pointerY = null; };
  function onPointer(event) {
    if (event.pointerType === 'mouse' || event.pointerType === 'pen') {
      // clientXY 是视口坐标；若画布相对文档定位则换算平移，避免滚动后错位。
      pointerX = event.clientX + window.scrollX - left;
      pointerY = event.clientY + window.scrollY - top;
    }
  }

  resize(); schedule();
  window.addEventListener('resize', () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(resize, 120); }, { passive: true });
  window.addEventListener('scroll', () => { left = window.scrollX; top = window.scrollY; }, { passive: true });
  window.addEventListener('pointermove', onPointer, { passive: true, capture: true });
  window.addEventListener('pointerdown', onPointer, { passive: true, capture: true });
  document.documentElement.addEventListener('pointerleave', clearPointer);
  window.addEventListener('blur', clearPointer);
  document.addEventListener('visibilitychange', () => { stop(); clearPointer(); schedule(); });
  reduceQuery.addEventListener('change', () => {
    stopped = reduceQuery.matches; stop(); clearPointer();
    if (stopped) ctx.clearRect(0, 0, width, height); else schedule();
  });
})();
