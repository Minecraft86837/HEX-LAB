import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..', 'dist');
const entries = ['index.html','hardware/index.html','projects/index.html','tech/index.html','logs/index.html','about/index.html'];
let links = 0;
for (const entry of entries) {
  const file = resolve(root, entry);
  const html = await readFile(file,'utf8');
  const nav = html.match(/<nav[\s\S]*?<\/nav>/)[0];
  assert.equal((nav.match(/<a /g) || []).length, 6, entry + ' must have six page links');
  assert(!/href="#/.test(nav), entry + ' nav must not be anchor-only');
  for (const match of html.matchAll(/(?:href|src)="([^"#]+)"/g)) {
    if (/^(https?:|data:)/.test(match[1])) continue;
    const dest = resolve(dirname(file),decodeURIComponent(match[1]));
    assert(dest.startsWith(root), 'Unexpected external local path');
    await access(dest); links++;
  }
  const particleScripts = [...html.matchAll(/<script([^>]*)>/g)].filter(m => /src="[^"]*particles\.js"/.test(m[1]));
  assert.equal(particleScripts.length, 1, entry + ' must load standalone particle script');
  assert(!/type="module"/.test(particleScripts[0][1]), entry + ' particle script must support file://');
  assert.equal((html.match(/type="module"/g) || []).length, 0, entry + ' must not require ES module CORS');
  assert.equal((html.match(/aria-current="page"/g) || []).length,1);
}
// 模拟六个页面的容器差异，确保共享脚本不会因缺少其他页面容器而中断。
// 这不代替真实浏览器布局/控制台测试。
for (const page of ['home','hardware','project','tech','logs','about']) {
  const containers = new Map();
  const make = () => ({innerHTML:'',hidden:true,dataset:{},addEventListener(){},classList:{toggle(){},add(){}},getAttribute(){return 'false'},setAttribute(){},getContext(){return null}});
  for (const key of ['#details','#dialog-content','.dialog-close','.menu-button','#navigation','#back-top','.header','#particles']) containers.set(key,make());
  containers.set('window', {scrollY:0,addEventListener(){}});
  if (['hardware','project','tech'].includes(page)) containers.set(`#${page}-list`,make());
  const oldWindow = globalThis.window;
  globalThis.window = containers.get('window');
  if (oldWindow) globalThis.window.HEXLAB = oldWindow.HEXLAB;
  globalThis.document = {querySelector:s=>containers.get(s)||null,addEventListener(){},querySelectorAll:()=>[]};
  globalThis.matchMedia = () => ({matches:true});
  await import('../src/data.js');
  await import(`../src/main.js?verify=${page}`);
  if (page === 'hardware') assert.equal((containers.get('#hardware-list').innerHTML.match(/<article /g)||[]).length,5);
  if (page === 'project') assert.equal((containers.get('#project-list').innerHTML.match(/<article /g)||[]).length,4);
  if (page === 'tech') assert.equal((containers.get('#tech-list').innerHTML.match(/<article /g)||[]).length,6);
}
console.log(`PASS: 6 independent pages; ${links} local resource/link references; 6 shared-script initializations; 5 hardware, 4 projects, 6 tech categories.`);
