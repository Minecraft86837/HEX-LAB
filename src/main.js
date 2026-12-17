const { hardware, projects, tech } = window.HEXLAB;

// 数据与粒子均为独立普通脚本，避免global var覆盖，兼容file://。
(() => {
const escapeHTML = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const deviceArt = type => {
  const details = {board:'<rect x="43" y="25" width="34" height="27" rx="4"/><path d="M49 32h22v13H49zM35 30h8m-8 9h8m-8 9h8m34-18h8m-8 9h8m-8 9h8M50 18v7m10-7v7m10-7v7m-20 27v7m10-7v7m10-7v7"/>',camera:'<rect x="35" y="21" width="50" height="39" rx="4"/><circle cx="60" cy="40" r="12"/><circle cx="60" cy="40" r="6"/>',handheld:'<rect x="29" y="20" width="62" height="43" rx="6"/><rect x="36" y="26" width="48" height="18" rx="2"/><path d="M38 51h44M38 56h44"/>',flipper:'<rect x="24" y="26" width="72" height="33" rx="13"/><rect x="33" y="33" width="30" height="18" rx="2"/><circle cx="77" cy="42" r="7"/><path d="M77 36v12m-6-6h12"/>'};
  return `<svg viewBox="0 0 120 80" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.5">${details[type] || details.board}</g></svg>`;
};
const $ = selector => document.querySelector(selector);
if ($('#hardware-list')) $('#hardware-list').innerHTML = hardware.map((item, index) => `<article class="hardware-card reveal"><div class="card-top"><span>${escapeHTML(item.category)}</span><span>0${index+1} / 05</span></div><div class="device-art">${deviceArt(item.icon)}<span>DEVICE / ${String(index+1).padStart(2,'0')}</span></div><div class="card-body"><div class="card-title"><h3>${escapeHTML(item.name)}</h3><span class="status">${escapeHTML(item.status)}</span></div><p>${escapeHTML(item.description)}</p><span class="feature-line">${escapeHTML(item.features)}</span><button class="card-link" data-kind="hardware" data-index="${index}" type="button">查看设备档案 <span>↗</span></button></div></article>`).join('');
if ($('#project-list')) $('#project-list').innerHTML = projects.map((item,index) => `<article class="project-card reveal"><div class="project-meta"><span>${escapeHTML(item.label)}</span><span class="status">${escapeHTML(item.status)}</span></div><div class="project-symbol" aria-hidden="true">${escapeHTML(item.index)}<span>↗</span></div><h3>${escapeHTML(item.name)}</h3><p>${escapeHTML(item.description)}</p><div class="tags">${item.tags.map(tag=>`<span>${escapeHTML(tag)}</span>`).join('')}</div><button class="card-link" data-kind="project" data-index="${index}" type="button">查看项目详情 <span>↗</span></button></article>`).join('');
if ($('#tech-list')) $('#tech-list').innerHTML = tech.map(item => `<article class="tech-card reveal"><span class="tech-number">${escapeHTML(item.number)} /</span><h3>${escapeHTML(item.title)}</h3><p>${escapeHTML(item.subtitle)}</p><div class="tech-items">${item.items.map(tag => `<span>${escapeHTML(tag)}</span>`).join('')}</div></article>`).join('');

const dialog = $('#details');
document.addEventListener('click', event => {
  const target = event.target.closest('[data-kind]');
  if (!target) return;
  const isHardware = target.dataset.kind === 'hardware';
  const item = (isHardware ? hardware : projects)[Number(target.dataset.index)];
  if (!item) return;
  $('#dialog-content').innerHTML = `<p class="eyebrow">${isHardware ? 'HARDWARE / 设备档案' : 'PROJECT / 项目档案'}</p><h2 id="dialog-title">${escapeHTML(item.name)}</h2><span class="status">${escapeHTML(item.status)}</span><p>${escapeHTML(item.description)}</p>${isHardware ? `<h3>技术特点</h3><p>${escapeHTML(item.features)}</p><h3>实践记录</h3><p>${escapeHTML(item.practice)}</p><h3>后续探索</h3><p>${escapeHTML(item.next)}</p>` : `<h3>项目记录</h3><p>${escapeHTML(item.detail)}</p><h3>相关方向</h3><p>${escapeHTML(item.tags.join(' / '))}</p>`}`;
  dialog.showModal();
});
$('.dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
const menuButton = $('.menu-button');
menuButton.addEventListener('click', () => { const open = menuButton.getAttribute('aria-expanded') === 'true'; menuButton.setAttribute('aria-expanded', String(!open)); });
$('#navigation').addEventListener('click', event => { if (event.target.closest('a')) menuButton.setAttribute('aria-expanded','false'); });
$('#back-top').addEventListener('click', () => window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'}));
const siteHeader = $('.header');
const syncHeader = () => { siteHeader.classList.toggle('is-sticky', window.scrollY > 48); $('#back-top').hidden = window.scrollY < 300; };
syncHeader();
window.addEventListener('scroll', syncHeader, {passive:true});
const motion = matchMedia('(prefers-reduced-motion: reduce)');
if ('IntersectionObserver' in window && !motion.matches) { const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) {entry.target.classList.add('visible'); observer.unobserve(entry.target);} }), {threshold:0.08}); document.querySelectorAll('.reveal').forEach(el => observer.observe(el)); }
// 各页共用数据与界面逻辑，保证异常来源可追踪。
})();
