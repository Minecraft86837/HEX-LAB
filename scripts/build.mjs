import { mkdir, cp, rm } from 'node:fs/promises';
import { resolve } from 'node:path';
const root = process.cwd();
const out = resolve(root, 'dist');
// 只清理由本项目构建生成的 dist 目录。
await rm(out, {recursive:true, force:true});
await mkdir(out, {recursive:true});
for (const entry of ['index.html','hardware','projects','tech','about','favicon.svg','src','logs']) await cp(resolve(root,entry),resolve(out,entry),{recursive:true});
console.log('Build complete: dist/');
