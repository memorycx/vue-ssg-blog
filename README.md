# vue-ssg-blog

一个用 Vue 3 + Vite + vite-ssg 搭建的极简个人站点。文章用 Markdown 写作，通过 Git submodule 接入独立的内容仓库，构建时预渲染成静态 HTML，可部署到 Cloudflare Pages 等任意静态托管平台。

## 特性

- 纯静态输出：构建时把每个路由预渲染成 HTML，对 SEO 和首屏友好。
- 内容与代码分离：文章放在独立仓库，通过 submodule 挂载到 `content/`。
- 写作体验不变：继续用 Obsidian 写 Markdown，支持 callout、`==高亮==`、`![[图片]]`。
- 无 UI 框架：原生 CSS + CSS 变量，自带浅色 / 深色模式。
- 页面：首页、项目、文章列表、文章详情、阅读、理财、关于、404。

## 技术栈

| 项 | 选择 |
| --- | --- |
| 框架 | Vue 3 |
| 构建 | Vite + vite-ssg |
| 路由 | Vue Router 4 |
| Markdown | markdown-it + gray-matter + markdown-it-mark |
| 页面 Head | @unhead/vue |
| 样式 | 原生 CSS + CSS 变量 |
| Node | 22 |

## 结构

```text
.
├── content/              # Git submodule：Markdown 内容仓库
├── scripts/
│   ├── build-content.mjs # Markdown -> src/generated/content.json
│   └── postbuild.mjs     # 生成 dist/404.html
├── src/
│   ├── components/       # 页头、页脚、文章行
│   ├── data/             # 站点信息、项目列表
│   ├── pages/            # 各页面
│   ├── router/           # 路由
│   ├── styles/           # 样式
│   └── generated/        # 构建产物，不提交
├── public/
├── index.html
└── package.json
```

## 快速开始

需要 Node 22。

```bash
git clone --recurse-submodules <本仓库地址>
cd vue-ssg-blog
npm install
npm run dev
```

`npm run dev` 会先生成内容 JSON，再启动 Vite 开发服务器。

## 内容仓库

文章不放在本站仓库里，而是通过 Git submodule 挂载到 `content/`。默认的 `.gitmodules` 指向作者自己的内容仓库，使用前请换成你自己的：

```bash
git submodule deinit -f content
git rm content
git submodule add <你的内容仓库地址> content
```

内容仓库的目录约定：

```text
content/
├── 2025/
│   ├── 读后感/
│   │   └── 某本书.md
│   └── 某篇文章.md
├── 2026/
│   └── 另一篇.md
├── 理财/
│   └── 2026日志.md
├── 阅读书单.md
├── 待读清单.md
└── 建站历史.md
```

分类规则：

- `YYYY/` 下的 `.md` 视为文章。
- 路径中包含名为 `读后感` 的目录时，类型为「读后感」，否则为「日常」。
- 标题优先取正文第一个 `# 标题`，没有时使用文件名。
- `阅读书单.md`、`待读清单.md` 渲染到 `/reading`。
- `理财/` 下的内容渲染到 `/finance`。
- `建站历史.md` 渲染到 `/about`。

可选 frontmatter：

```yaml
---
title: 自定义标题
date: 2026-10-05
---
```

`date` 未填写时使用 Git 提交日期。

Obsidian 语法会在构建时转换：

- `> [!NOTE]` 等 callout → 带样式的引用块
- `==高亮==` → `<mark>`
- `![[图片]]` → 图片（图片需放在内容仓库里，构建时复制到 `public/content-images/`）

更新内容后，在站点仓库里执行：

```bash
git submodule update --remote content
git add content
npm run build
```

`git add content` 会记录新的 submodule 指针；提交并推送后，托管平台才能构建出最新内容。

## 构建

```bash
npm run build
```

依次执行：生成 `src/generated/content.json` → vite-ssg 预渲染 → 生成 `dist/404.html`，输出到 `dist/`。

## 部署到 Cloudflare Pages

1. 把本站仓库推到 GitHub（Cloudflare Pages 不能直接连接 Gitee）。
2. Cloudflare Pages → Create a project → Connect to Git → 选择仓库。
3. 构建设置：
   - Framework preset: None
   - Build command: `npm run build:cf`
   - Build output directory: `dist`
   - Root directory: `/`
   - 环境变量 `NODE_VERSION=22`（或使用仓库里的 `.nvmrc`）
4. `build:cf` 会先执行 `git submodule update --init --recursive`，再构建。若托管平台无法访问内容仓库所在的平台，可以把内容仓库镜像到 GitHub，再修改 `.gitmodules` 里的 URL。

上线后得到 `*.pages.dev` 地址；绑定自定义域名在 Cloudflare Pages 的 Custom domains 中操作。

## 自定义

- `src/data/site.js`：站点名、个人介绍、导航、邮箱、GitHub。
- `src/data/projects.js`：项目列表、截图 `cover`、链接 `links`。
- `public/favicon.svg`：站点图标。
- `src/styles/main.css`：配色、字体和版式。
