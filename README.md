# Anoryn Labs

Anoryn 的个人项目展示站 —— 收录当下仍在维护的 8 个项目：桌面应用、游戏、小程序、Web 应用与开源组件。

- 线上地址：<https://anoryn.github.io/labs/>
- 技术栈：Astro 7（静态输出）+ 原生 CSS / TypeScript，零客户端框架，淡色主题
- 部署：GitHub Actions → GitHub Pages（推送到 `main` 或每天定时自动构建发布）
- 版本号：由 `scripts/sync-versions.mjs` 从各项目的 GitHub 仓库同步，页面不手写版本号

## 项目清单

| # | 项目 | 方向 | 一句话介绍 | 主要技术 |
|---|------|------|-----------|---------|
| 01 | AEGIRN 安全中枢 | 桌面应用 | 面向 Windows 的个人主机安全监测与响应工作台 | Rust · Tauri 2 · React 18 |
| 02 | Dawdle Town · 慢慢小镇 | 游戏 | Godot 4.8 打造的单机第一人称 3D 小镇经营游戏 | Godot 4.8 · GDScript · Blender |
| 03 | Studia | 桌面应用 | 资料不出本机的 AI 知识库与论文写作桌面应用 | Tauri 2 · Rust · llama.cpp |
| 04 | Compendium · 考研知识库 | 小程序 | 387 条本地知识条目的离线考研复习微信小程序 | uni-app · Vue 3 · TypeScript |
| 05 | Pulseboard | 桌面应用 | 只读扫描本地代码项目的 Windows 状态看板 | Tauri 2 · Rust · React 19 |
| 06 | LumaMesh · 近光 | 桌面应用 | 不用云端的局域网聊天主机与多端客户端 | Go · React 19 · WebSocket |
| 07 | Nuitra · 技术博客 | Web 应用 | Next.js + Go + MySQL 的编辑型全栈技术博客 | Next.js 15 · Go · MySQL |
| 08 | Tessera · 小程序公式组件 | 组件库 | 不依赖 WebView 的微信小程序原生 LaTeX 渲染组件 | TypeScript · WXML · WXSS |

## 本地开发

```bash
npm install
npm run sync:versions   # 手动从 GitHub 同步各项目版本号（npm run build 前也会自动执行）
npm run dev             # http://localhost:4321/labs/
npm run build           # 输出到 dist/
npm run preview         # 预览构建产物
```

> 需要 Node.js ≥ 22.23.4（本地使用 Node 26 LTS，CI 使用 Node 26）。站点配置了 `base: '/labs'` 以匹配 GitHub Pages 项目站点路径。

## 版本号同步

项目页上的版本号不写在 `projects.ts` 里，而是由 `scripts/sync-versions.mjs` 在构建前从 GitHub 读取，结果写入 `src/data/versions.json`。取值优先级：

1. GitHub 最新 Release（正式版）
2. 最新的版本号 Tag
3. 仓库默认分支的版本清单（`package.json` / `Cargo.toml`）
4. 仓库 README 中的版本声明（如 Dawdle Town 的「当前版本：v0.13.0-E」）
5. 上一次同步成功的缓存 / 内置兜底值

本地运行时会自动使用 `gh auth token` 读取私有仓库；CI 中默认使用 `GITHUB_TOKEN` 同步公开仓库，私有仓库沿用已提交的 `versions.json`。如需让 CI 也同步私有仓库，可在仓库 Secrets 中添加 `VERSIONS_TOKEN`（对各项目仓库有只读权限的 PAT）。工作流每天北京时间 04:23 定时重建，发布新 Release 后最迟次日自动反映到站点，也可以在 Actions 里手动触发。

## 目录结构

```text
scripts/
  sync-versions.mjs         # 从 GitHub 同步各项目版本号 → src/data/versions.json
src/
  data/projects.ts          # 全部项目资料（名称、简介、亮点、技术栈、状态）
  data/versions.json        # 自动生成的版本号快照（勿手改）
  layouts/BaseLayout.astro  # 页面骨架、SEO、字体与全局脚本
  components/
    SiteHeader.astro        # 顶栏
    SiteFooter.astro        # 页脚
    ProjectCard.astro       # 项目卡片
    ProjectCover.astro      # 8 套按项目生成的 SVG 封面图案
  pages/
    index.astro             # 首页：Hero / 项目档案（筛选 + 搜索）/ 关于
    projects/[slug].astro   # 项目详情页
    404.astro               # 404 页面
  styles/global.css         # 设计变量与基础样式
public/favicon.svg
.github/workflows/deploy.yml
```

## 如何新增或修改项目

1. 打开 `src/data/projects.ts`，在 `projectSeeds` 数组中新增 / 编辑一项：`repo` 填 GitHub 仓库的 `owner/name`，`status` 只写状态（如「持续迭代」「可用」），不要写版本号（`cover` 可选 `radar`、`islands`、`mesh`、`formula`、`pulse`、`beacon`、`folio`、`tiles`）。`overview` 写 2–3 句短句即可，技术栈填在 `stack` 里，会显示在详情页的概览下方。
2. 在 `scripts/sync-versions.mjs` 的 `SOURCES` 中为新项目补一条来源配置（仓库、版本清单路径或 README 匹配规则）。
3. 若新增了分类，在 `categories` 中补充并在 `CategoryId` 中加入对应 id。
4. 运行 `npm run sync:versions` 确认版本号读取正常，`npm run dev` 本地确认后提交推送，GitHub Actions 会自动发布。

## 许可

站点代码以 MIT 许可开源；各项目的介绍文字整理自对应项目的 README、架构文档与源码。