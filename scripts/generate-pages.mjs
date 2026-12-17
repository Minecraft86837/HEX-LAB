import { mkdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';

// 所有页面共享外壳；生成真实静态 HTML，不使用 hash 模拟二级页。
const root = fileURLToPath(new URL('../', import.meta.url));
const pages = [ ['home','首页'], ['hardware','硬件实验室'], ['projects','项目中心'], ['tech','技术探索'], ['logs','实验日志'], ['about','关于'] ];
const icon = name => {
  const paths = {
    flask:'<path d="M13 3h10m-8 0v11L6 29q-2 4 3 4h18q5 0 3-4l-9-15V3M11 23h14"/>',
    pulse:'<path d="M2 19h8l5-13 7 25 5-12h7"/>',
    options:'<path d="M5 9h26M5 19h26M5 29h26M12 5v8m13 2v8m-10 2v8"/>',
    network:'<path d="M18 5v10M7 29v-9h22v9M18 20v9"/><rect x="12" y="2" width="12" height="7" rx="1"/><rect x="2" y="27" width="10" height="7" rx="1"/><rect x="13" y="27" width="10" height="7" rx="1"/><rect x="24" y="27" width="10" height="7" rx="1"/>',
    board:'<rect x="6" y="6" width="24" height="24" rx="3"/><rect x="12" y="12" width="12" height="12"/><path d="M12 2v4m6-4v4m6-4v4M12 30v4m6-4v4m6-4v4M2 12h4m-4 6h4m-4 6h4m24-12h4m-4 6h4m-4 6h4"/>',
    code:'<path d="M12 8 2 18l10 10m12-20 10 10-10 10M21 4l-6 28"/>',
    lock:'<rect x="6" y="15" width="24" height="19" rx="3"/><path d="M11 15V9a7 7 0 0 1 14 0v6m-7 8v5"/>',
    screen:'<rect x="3" y="4" width="30" height="22" rx="2"/><path d="M18 26v7m-8 0h16"/>'
  };
  return `<svg class="ui-icon" viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] || paths.code}</svg>`;
};
const heading = title => `<div class="section-heading"><h2>${title}</h2><div class="line-shape"></div></div>`;
const hardware = `<section class="content-section"><div class="wrap">${heading('硬件实验室')}<div id="hardware-list" class="hardware-grid"></div><p class="footnote">设备图为原创示意，不是实拍照片。所有实践状态以真实记录为准。</p></div></section>`;
const projects = `<section class="content-section"><div class="wrap">${heading('项目中心')}<div id="project-list" class="project-grid"></div></div></section>`;
const tech = `<section class="content-section"><div class="wrap">${heading('技术探索')}<p class="page-description">正在接触与持续关注的方向，不代表熟练度或技术等级。</p><div id="tech-list" class="tech-grid"></div></div></section>`;
const logs = `<section class="content-section"><div class="wrap"><article class="document-panel"><h1>实验日志：</h1><p>这里记录实验目标、设备、技术、依赖、实施过程、问题、排查方法、最终结果与后续计划。</p><h2>第一条记录，留给真实的实验。</h2><p>尚无整理完毕的实验文章。不会用虚构记录填充页面。</p><p>目前预留 Markdown 模板文件；尚未实现 Markdown 自动渲染和文章索引。</p><a class="outline-button" href="../logs/模板.md" download>下载日志模板</a></article></div></section>`;
const about = `<section class="content-section"><div class="wrap"><article class="document-panel"><h1>关于 HEX LAB：</h1><p>HEX LAB 是一个持续生长的个人数字实验室。这里记录硬件、网络、软件与数字世界中的探索，不刻意包装成果，也不回避过程中的问题。</p><h2>保持好奇，继续动手。</h2><p>一名正在探索信息技术与数字世界的学习者，持续关注嵌入式开发、网络安全、物联网、软件工程与数码设备。</p><h2>网站建设初衷</h2><p>探索硬件、网络与那些有趣的小东西。不急着抵达终点，先把每一次尝试认真留下。</p><h2>联系与主页</h2><p>GitHub 主页链接待本人确认后添加。这里不公开未经确认的个人信息。</p></article></div></section>`;
const home = `<section class="hero" id="home"><div class="wrap hero-container"><div class="home-heading"><span class="ghost" aria-hidden="true">HEX LAB</span><h1>HEX LAB<br>个人数字实验室</h1><h2>探索硬件、网络</h2><p>与那些有趣的小东西。</p></div><div class="home-device" aria-hidden="true"><div class="device-shell"><span class="device-brand">HEX LAB / EXPLORATION KIT</span><div class="device-screen"><strong>HELLO, WORLD.</strong><span>Hardware · Network · Code<br>Keep exploring_</span></div><div class="device-pad">✚</div><span class="device-caption">PERSONAL DIGITAL LABORATORY</span></div></div></div></section>
<section class="home-intro"><div class="wrap"><div class="intro-grid">
<article class="intro-card">${icon('flask')}<h3>硬件探索</h3><p>从开发板、设备到固件与工具链，在真实动手中理解软硬件的连接。</p><a href="./hardware/index.html">进入硬件实验室</a></article>
<article class="intro-card">${icon('pulse')}<h3>项目实践</h3><p>记录已经尝试的项目、正在推进的开发，以及处于规划阶段的想法。</p><a href="./projects/index.html">查看项目中心</a></article>
<article class="intro-card">${icon('options')}<h3>真实记录</h3><p>保留过程、问题和后续计划，不虚构成果，不用技术等级包装学习经历。</p><a href="./logs/index.html">查看实验日志</a></article>
</div></div></section>
<section class="home-features"><div class="wrap">${heading('探索方向')}<div class="feature-grid">${[
['board','嵌入式开发','从 Arduino 与开发板开始，逐步了解固件、接口与工具链。'],
['network','物联网与网络','关注设备互联、TCP/IP 与网络工程基础。'],
['lock','信息安全','在合法授权的环境中学习信息安全基础与 CTF。'],
['screen','前端与界面','学习 HTML、CSS 与 JavaScript，记录页面开发实践。'],
['code','软件工程','关注 Git、依赖管理、构建与软件维护过程。'],
['options','数码设备','以真实体验为起点，探索设备背后的技术与可能性。']
].map(([i,t,d])=>`<div class="single-feature">${icon(i)}<h3>${t}</h3><p>${d}</p></div>`).join('')}</div>
<div class="overview-panel"><h2>实验室入口</h2><p>一名正在探索信息技术与数字世界的学习者，持续关注嵌入式开发、网络安全、物联网、软件工程与数码设备。</p><div class="overview-links"><a class="outline-button" href="./hardware/index.html">硬件档案</a><a class="outline-button" href="./projects/index.html">项目档案</a><a class="outline-button" href="./tech/index.html">技术分类</a></div></div></div></section>`;
const bodies = {home,hardware,projects,tech,logs,about};
for (const [key,label] of pages) {
  const base = key === 'home' ? './' : '../';
  const href = target => `${base}${target==='home'?'index.html':`${target}/index.html`}`;
  const nav = pages.map(([target,title])=>`<a href="${href(target)}"${key===target?' aria-current="page"':''}>${title}</a>`).join('');
  const html = `<!doctype html>
<html lang="zh-CN"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="description" content="HEX LAB 个人数字实验室，记录硬件、网络和技术探索。"><meta name="theme-color" content="#26000d"><title>${label} | HEX LAB 个人数字实验室</title><link rel="icon" href="${base}favicon.svg" type="image/svg+xml"><link rel="stylesheet" href="${base}src/style.css"><script src="${base}src/data.js" defer></script><script src="${base}src/main.js" defer></script><script src="${base}src/particles.js" defer></script></head>
<body data-page="${key}"><a class="skip" href="#main">跳至主要内容</a><canvas id="particles" aria-hidden="true"></canvas>
<header class="header"><div class="nav-inner"><a class="brand" href="${href('home')}" aria-label="HEX LAB 首页"><span class="brand-mark">H<span>·</span></span><span>HEX LAB<small>个人数字实验室</small></span></a><button class="menu-button" type="button" aria-expanded="false" aria-controls="navigation" aria-label="展开导航">☰</button><nav id="navigation" aria-label="主导航">${nav}</nav></div></header>
<main id="main">${key==='home'?'':'<section class="sub-hero" aria-label="页面顶部装饰横幅"></section>'}${bodies[key]}</main>
<footer class="footer"><div class="wrap footer-inner"><div><h2>保持好奇，继续动手。</h2><p>探索硬件、网络与那些有趣的小东西。</p><p class="footer-note">© HEX LAB · 个人数字实验室</p></div><a class="footer-button" href="${href(key==='about'?'home':'about')}">${key==='about'?'返回首页':'关于实验室'}</a></div></footer><button id="back-top" type="button" aria-label="返回顶部" hidden>↑</button>
<dialog id="details" aria-labelledby="dialog-title"><button class="dialog-close" type="button" aria-label="关闭详情">×</button><div id="dialog-content"></div></dialog></body></html>
`;
  const directory = key === 'home' ? root : resolve(root,key);
  await mkdir(directory,{recursive:true});
  await writeFile(resolve(directory,'index.html'),html,'utf8');
}
console.log('Generated six static pages: home, hardware, projects, tech, logs, about.');
