# 余白 / Yohaku — Astro 版

个人站点 <https://yuzhangsjtu.github.io>，基于 [余白 / Yohaku](https://github.com/Innei/Yohaku) 主题（Next.js 16 + mx-space）移植的 Astro 静态站。

主题样式、布局、字体、黑夜模式与中英双语沿用原项目代码；依赖 mx-space 后端的功能已移除，内容由 Astro content collections 驱动。推送到 `main` 后由 GitHub Actions（`.github/workflows/deploy.yml`，`withastro/action`）自动构建并部署到 GitHub Pages。

## 命令

```sh
pnpm install
pnpm dev       # 开发（localhost:4321）
pnpm build     # 静态构建到 dist/，随后 Pagefind 生成搜索索引 dist/pagefind/
pnpm preview   # 预览构建产物
pnpm check     # 设计契约校验（见下文）
```

## 栏目与路由

英文为默认语言（无前缀），中文位于 `/zh/*` 下（Astro i18n，`prefixDefaultLocale: false`）。

| 路由 | 内容 |
| --- | --- |
| `/` | 首页：Hero（含个人介绍）/ 近期笔墨 / 年度时间轴 |
| `/posts`、`/posts/<category>/<slug>` | 文章列表（含原时间线）与详情，分类：`essay` 随笔 / `reading` 读书笔记 / `tech` 技术 |
| `/projects`、`/projects/<slug>` | 项目列表与站内项目页（项目页下列出带对应 tag 的文章） |
| `/research` | 研究 / 论文列表，数据来自 `src/data/publications.ts` |
| `/friends` | 朋友们，数据来自 `src/data/friends.ts` |
| `/<slug>` | 独立页（如 `about-me`、`about-site`） |
| `/feed.xml` | RSS；另由 `@astrojs/sitemap` 生成站点地图 |

历史路由的兼容：`/timeline`、`/notes` 重定向到 `/posts`（见 `astro.config.mjs`）；`/posts/research/<slug>` 由 `src/pages/(zh/)posts/research/[slug].astro` 跳转到 `/posts/reading/<slug>`，且不进 sitemap。

## 搜索

站内搜索基于 [Pagefind](https://pagefind.app)：`pnpm build` 在 `astro build` 之后运行 `pagefind`（配置见 `pagefind.yml`），为 `dist/` 生成分语言的静态索引（扩展版二进制，自带中文分词）。

- 只索引带 `data-pagefind-body` 的元素：文章详情（标题 + 正文）与站内项目页（简介），列表页、首页等不进索引；元信息栏与 KaTeX 公式被排除。
- `category` 作为筛选项（文章分类 / 项目），`date` 作为结果元信息。
- 前端：`src/components/layout/SearchDialog.astro` + `src/scripts/search.ts`，`⌘K` / `Ctrl+K` / `/` 或导航栏放大镜打开；首次打开时才加载索引，只搜索当前语言。
- `pnpm dev` 下没有索引，弹窗会提示改用 `pnpm build && pnpm preview` 体验。

## 内容写作

```
src/content/
├── posts/{zh,en}/<slug>.md      # 文章：title / date / modified? / category{name,slug} / tags / summary? / pin?
├── projects/{zh,en}/<slug>.md   # 项目：name / description / date / status / tag? / url? / links / order
└── pages/{zh,en}/<slug>.md      # 独立页：title / subtitle? / date?
```

- schema 定义见 `src/content.config.ts`；中英两份文件以相同 slug 对应。
- `pin`：`true` 或数字（越小越靠前）将文章置顶于 `/posts`。
- 项目设置了外部 `url` 时，`/projects` 直接外链，不生成站内页；`order` 越小越靠前。
- 论文写在 `src/data/publications.ts`：未设置 `project` 的条目按 `status` 分组显示在 `/research`，设置了 `project` 的只出现在对应项目页。
- Markdown 支持 KaTeX 数学公式（`remark-math` + `rehype-katex`）。
- 站点信息（标题、头像、社交、Hero 文案等）在 `src/site.config.ts`；界面文案在 `src/i18n/messages/{zh,en}/*.json`。

### 从旧博客迁移 / 翻译

`scripts/migrate-translate.mjs` 把 Hexo 旧博客（`/Users/yu/blog/source/_posts`）的文章导入 `posts/zh`，并调用 DeepSeek API 翻译到 `posts/en`。进度记录在 `scripts/migration-manifest.json`，重复运行会跳过已完成条目。

```sh
DEEPSEEK_API_KEY=... node scripts/migrate-translate.mjs [--limit N] [--only <源文件名>]... [--concurrency N] [--dry]
```

## 从原项目保留的部分

| 内容 | 来源 |
| --- | --- |
| 设计 tokens（色阶/字阶/字体栈/`@custom-variant dark`） | `packages/design-system/src/tokens.css` → `src/styles/tokens.css` |
| 全部主题 CSS（纸张噪点、页面光晕、时间轴、滚动条、动画、打印…） | `apps/web/src/styles/*` → `src/styles/*` |
| 暗色机制：`<html data-theme>` + localStorage `theme` + 系统跟随 + 切换时的视图过渡 | next-themes 行为 + `lib/dom.ts` → `src/scripts/` |
| 动态 accent：五对日本传统色随机取一对，OKLCH 注入 `--color-accent` 与 `--color-root-bg` | `lib/accent-color.ts` → `src/lib/accent-color.ts`（构建时生成） |
| 页面光晕（seed 驱动 hue） | `PageColorGradient` + `lib/glow.server.ts` → `src/lib/glow.ts` |
| 布局：AppShell / Header（桌面纸面纯文字导航 + 茜色下划线，移动端展开菜单）/ Footer / 容器 / 信纸 Paper | 对应 React 组件转为 `.astro` |
| 字体：Instrument Sans + Noto Serif SC（@fontsource 自托管），zh 非 Apple 端按需加载 MiSans，per-locale 字体栈 | `lib/fonts.ts` / `font-locale.ts` / `MiSansLoader` |
| i18n 消息目录与 `useTranslations(locale, ns)` 同名 API | next-intl → `src/i18n/` |
| 相对时间、时间轴渐显（IntersectionObserver stagger）等交互 | 原 hooks 逻辑移植为少量原生 JS |

## 移除的后端功能

评论、阅读/点赞计数、实时在线（Socket.IO）、登录/鉴权、后端搜索（已由 Pagefind 静态搜索替代）、说说/思考、订阅、Activity 状态、OG 图生成、管理后台入口；原「手记」栏目也已删除。季节性 canvas 粒子背景（樱花/紫藤/雪/萤火虫）为 React+shader 子系统，未移植（如需可作为 React island 接入）。

## 设计契约（design-system/）

`design-system/` 收录了上游公开设计仓库的契约文档：`CHEATSHEET.md`（一页速查：色阶三层制、字阶 role+px、间距/圆角/毛玻璃决策表）、`references/`（tokens/排版/组件/反模式全规格）、`templates/`（已合规的 HTML 片段起手式）。改样式或新增页面前先扫一眼速查表。

```sh
pnpm check   # 校验 cheatsheet ↔ tokens.css 无漂移；src 内无被禁类
             # （neutral-50…950、text-xs/sm/…、text-[Npx]）
```

上游应用代码自带的例外已在 `scripts/check-design.mjs` 里列入白名单。

## 工程化注意点

1. **不要把任何样式文件命名为 `tailwindcss.css`**：`@import "tailwindcss"` 会解析到同目录同名文件造成自引用循环（构建 OOM/EMFILE）。本仓库已改名 `main.css`。
2. **Tailwind v4 通过官方 `@tailwindcss/vite` 插件接入**（`astro.config.mjs`）：必须让 Tailwind 先消费 `@theme/@source/@custom-variant` 等 at-rule，Vite 自带的 CSS 管线无法正确处理 `@import 'tailwindcss'`。
3. **Markdown 显式使用 unified 管线**：Astro 7 默认的 Sätteri 处理器不运行 remark/rehype 插件，会导致 KaTeX 失效。
4. **`compressHTML: true`**：保持 HTML 空白规则，避免 Astro 7 默认的 jsx 规则吞掉相邻行内元素间的空格。
