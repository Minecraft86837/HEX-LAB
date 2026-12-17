# HEX LAB

个人数字实验室：记录硬件、嵌入式、网络和软件探索。项目使用原生 HTML、CSS、JavaScript 与 Canvas；没有运行时第三方依赖。示意设备插图为本项目原创 SVG，并非设备实拍。

## 本地运行

需要 Node.js 22 和 npm。Windows PowerShell 如果禁止执行 npm.ps1，可使用 `npm.cmd`。

```sh
npm install
npm run check
npm run build
```

页面顶部使用 `defer` 顺序加载 `src/data.js`、`src/main.js`、`src/particles.js`，均为普通脚本。可直接双击 `index.html` 打开；不再要求通过 HTTP 启动粒子。若线上需要 Markdown 动态加载或数据请求，再启用本地 HTTP 服务。

## 编辑内容

`src/data.js` 分别维护设备、项目和技术方向。设备与项目卡片的详情也从同一数据读取。只记录真实事实；未经确认的信息标为待补充。日志位于 `logs/`，目前只是预留 Markdown 文件及规范，**尚未实现 Markdown 页面渲染或自动索引**。

## GitHub Pages

`.github/workflows/deploy.yml` 使用 GitHub Actions 构建并部署 `dist/`。仓库名称、公开范围及提交者身份需主人确认；创建仓库前检查敏感信息。推送 main 后在仓库 Settings → Pages 中选择 GitHub Actions 作为来源，检查 Actions 成功后访问部署地址。本站使用相对路径，支持项目路径部署。尚未实际发布，配置仍需在线验证。

## 依赖及素材

项目 npm 运行时和开发依赖均为零。使用浏览器内置 Canvas；GitHub Actions 使用 checkout@v4、setup-node@v4、upload-pages-artifact@v3、deploy-pages@v4（版本为主版本标签，许可证与供应链细节发布前核验）。字体使用本机系统字体，无外部字体请求。未使用参考网站的代码或图片。

## 多页面结构与界面维护

导航使用真实静态页面，不再使用首页锚点：`index.html`、`hardware/index.html`、`projects/index.html`、`tech/index.html`、`logs/index.html`、`about/index.html`。页面可以直接打开、刷新及使用浏览器前进后退。

公共导航、首页内容和二级页外壳在 `scripts/generate-pages.mjs` 维护；修改后执行 `npm run generate`。`npm run build` 会先生成六页再打包，因此不要仅手工修改生成后的 HTML。卡片内容仍在 `src/data.js`，样式在 `src/style.css`。

`node scripts/verify.mjs` 检查构建结果六页导航、73 处本地路径及共享脚本初始化。浏览器尺寸/交互检查与像素级视觉验收是不同检查，不宣称已经像素一致。

## 更新日志

### 2026-12-17

- [优化] 整体背景对比降低 60%：以底色 #050102 为锚把 src/background.webp 的像素偏差线性压缩为原来的 40%（减少 60%），保持全屏固定 cover 与原 30% 深色遮罩，涂鸦更隐蔽不抢文字。
- [优化] 二级窗口底图同步更换：参考 flippercn.com 二级面板使用纯黑底（bg2.png）的做法，移除卡片（intro-card）、概览面板（overview-panel）、文档面板（document-panel）与详情弹窗（dialog）的旧灰白 texture.svg 平铺底纹，统一改为纯深黑底（#080609 / #090509），与红黑主题及低对比主背景一致。
- [优化] 页面背景替换为红黑霓虹科技涂鸦壁纸：将「深色霓虹科技涂鸦壁纸_屏幕Flipper版.png」按站点红黑配色重新着色为 src/background.webp，全屏固定覆盖（叠加 30% 深色遮罩保证文字可读），替代原 572px 平铺灰白底纹；卡片与对话框底纹保持不变。
- [优化] 粒子效果与 flippercn.com 1:1 对齐（canvas-nest v1.0.1 算法，color 0,205,205 / opacity 0.7 / count 99）：固定 99 个粒子与每帧 ±1px 位移，连线半径 ≈77.5px、鼠标感应半径 ≈141.4px，悬停在 100–141px 环形区域的粒子被缓慢牵引向鼠标，线宽与透明度随距离衰减，粒子点改为与对照站一致的 1px 深色点。
- 完成 GitHub Pages 部署配置（Settings → Pages 的 Source 设为 GitHub Actions）。
- 启用 GitHub Actions 作为 Pages 发布来源。
- 完成网站构建及线上部署验证：重跑失败的部署工作流（第 2 次运行）build 与 deploy 均成功，线上地址 https://minecraft86837.github.io/HEX-LAB/ 可访问，六个页面与 CSS/JS/SVG/模板资源均返回 200。
- 完成 HEX LAB 独立 GitHub 仓库初始化。
- 完成项目源目录身份核验。
- 完成项目文件安全检查。
- 完成 Git 主分支 main 初始化。
- 完成首次 GitHub 提交与推送。
- 建立独立仓库，避免与青年诗词网等其他项目混淆。

## 注意

主页 GitHub 地址、项目细节及实际状态仍需本人确认。不要提交密钥、个人隐私、node_modules 或 dist。本站无后台，不能直接在线编辑并持久保存内容。
