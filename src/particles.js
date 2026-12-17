/* 粒子脚本：与 https://flippercn.com/ 的粒子效果 1:1 对齐。
   对照站使用 canvas-nest v1.0.1（MIT，hustcc/canvas-nest.js），并在脚本标签上配置：
   color="0,205,205" opacity="0.7" zIndex="-2" count="99"。
   本文件按该库的实际算法重写：固定 99 个粒子、每帧位移 ±1px、1px 默认黑色点、
   连线距离平方上限 6000（≈77.46px）、鼠标点距离平方上限 20000（≈141.42px）、
   鼠标 100~141px 环形区域内每帧向鼠标靠拢偏移的 3%、线宽 t/2、透明度 t+0.2，
   整个画布 CSS opacity 0.7。独立脚本而非 ES 模块，直接双击 index.html 时也能运行。 */
(() => {
  'use strict';
  const canvas = document.getElementById('particles');
  const ctx = canvas && canvas.getContext('2d');
  if (!ctx) return;

  // 与对照站脚本标签上的配置严格一致。
  const COLOR = '0,205,205';
  const OPACITY = '0.7';
  const COUNT = 99;
  const LINK_MAX = 6000;   // 粒子之间：距离平方上限，约 77.46px
  const MOUSE_MAX = 20000; // 鼠标点：距离平方上限，约 141.42px

  const reduceQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  let width = 0, height = 0, frame = null;
  let stopped = reduceQuery.matches;
  let points = [];
  // 鼠标点作为粒子列表末尾的特殊节点；未进入页面时坐标为 null。
  const pointer = { x: null, y: null, max: MOUSE_MAX };

  function resizeCanvas() {
    width = canvas.width = window.innerWidth || document.documentElement.clientWidth || document.body.clientWidth;
    height = canvas.height = window.innerHeight || document.documentElement.clientHeight || document.body.clientHeight;
  }

  function init() {
    resizeCanvas();
    points = Array.from({ length: COUNT }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      xa: 2 * Math.random() - 1,
      ya: 2 * Math.random() - 1,
      max: LINK_MAX
    }));
    canvas.dataset.particleCount = String(COUNT);
  }

  function draw() {
    frame = null;
    if (stopped || document.hidden) return;
    ctx.clearRect(0, 0, width, height);
    const all = points.concat([pointer]);
    for (let i = 0; i < points.length; i++) {
      const p = points[i];
      p.x += p.xa;
      p.y += p.ya;
      p.xa *= (p.x > width || p.x < 0) ? -1 : 1;
      p.ya *= (p.y > height || p.y < 0) ? -1 : 1;
      // canvas-nest 未设置 fillStyle，粒子点为 1px 默认黑色方块（在深色背景上几乎不可见）。
      ctx.fillStyle = '#000';
      ctx.fillRect(p.x - 0.5, p.y - 0.5, 1, 1);
      for (let j = i + 1; j < all.length; j++) {
        const q = all[j];
        if (q.x === null || q.y === null) continue;
        const dx = p.x - q.x, dy = p.y - q.y, d2 = dx * dx + dy * dy;
        if (d2 >= q.max) continue;
        // 鼠标点：100px（max/2）到 141px 之间，粒子每帧向鼠标靠拢偏移的 3%；
        // 100px 以内不再移动，只保留连线（靠近鼠标的线更亮、更粗）。
        if (q === pointer && d2 >= q.max / 2) {
          p.x -= 0.03 * dx;
          p.y -= 0.03 * dy;
        }
        const t = (q.max - d2) / q.max;
        ctx.beginPath();
        ctx.lineWidth = t / 2;
        ctx.strokeStyle = 'rgba(' + COLOR + ',' + (t + 0.2) + ')';
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(q.x, q.y);
        ctx.stroke();
      }
    }
    schedule();
  }

  function schedule() {
    if (frame === null && !stopped && !document.hidden) frame = requestAnimationFrame(draw);
  }
  function stop() {
    if (frame !== null) cancelAnimationFrame(frame);
    frame = null;
  }
  function onPointer(event) {
    if (event.pointerType && event.pointerType !== 'mouse' && event.pointerType !== 'pen') return;
    // 画布是 fixed 定位铺满视口，直接使用视口坐标，与 canvas-nest 的 clientX/clientY 一致。
    pointer.x = event.clientX;
    pointer.y = event.clientY;
  }
  function clearPointer() { pointer.x = null; pointer.y = null; }

  init();
  canvas.style.opacity = OPACITY;
  schedule();

  window.addEventListener('resize', () => {
    // 与对照站一致：粒子不重建、不重新分布，只同步画布尺寸避免拉伸裁剪。
    resizeCanvas();
  }, { passive: true });
  window.addEventListener('pointermove', onPointer, { passive: true, capture: true });
  document.documentElement.addEventListener('pointerleave', clearPointer);
  window.addEventListener('blur', clearPointer);
  document.addEventListener('visibilitychange', () => { stop(); clearPointer(); schedule(); });
  reduceQuery.addEventListener('change', () => {
    stopped = reduceQuery.matches; stop(); clearPointer();
    if (stopped) ctx.clearRect(0, 0, width, height); else schedule();
  });
})();
