# Anoryn Labs

Anoryn 的个人项目展示站 —— 收录本机 D 盘与 E 盘上亲手做的 11 个项目：桌面应用、游戏、学习平台、小程序、AI 工具与实用工具集。

- 线上地址：<https://anoryn.github.io/labs/>
- 技术栈：Astro 7（静态输出）+ 原生 CSS / TypeScript，零客户端框架
- 部署：GitHub Actions → GitHub Pages（推送到 `main` 自动构建发布）

## 项目清单

| # | 项目 | 方向 | 一句话介绍 | 本机路径 |
|---|------|------|-----------|---------|
| 01 | AEGIRN 安全中枢 | 桌面应用 | 面向 Windows 的个人主机安全监测与响应中枢（Rust × Tauri 2） | `D:\AEGIRN` |
| 02 | Dawdle Town · 慢慢小镇 | 游戏 | Godot 4.8 打造的第一人称 3D 异步联机小镇经营游戏 | `E:\Dawdle Town` |
| 03 | LocalStudy | 桌面应用 | 数据全部留在本机的 AI 学习桌面应用（Tauri 2 + Rust + 本地 llama.cpp） | `E:\Anoryn\LocalStudy` |
| 04 | 考研知识库 | 小程序 | 387 条本地知识条目的离线考研复习微信小程序 | `D:\project\math-show` |
| 05 | Growth OS | 学习平台 | 回答“过去 30 天你到底成长了什么”的个人成长评估系统 | `D:\project\Growth OS` |
| 06 | 学习复盘平台 | 学习平台 | 计划、打卡、看板、AI 诊断、复盘与薄弱点闭环 | `D:\project\learning-platform` |
| 07 | 循序行 Seqora | 小程序 | 目标分数驱动的学习规划助手（uni-app 多端） | `D:\project\Seqora` |
| 08 | 考研学习助手 | 小程序 | 微信小程序 + NestJS 全栈 Monorepo 项目 | `D:\project\stu` |
| 09 | Study OS | 学习平台 | Goal → Plan → Task → Session → Statistics 学习操作系统 | `D:\project\StudyOS` |
| 10 | 本地 AI 服务套件 | AI 工具 | 一键脚本拉起本地聊天、RAG 知识库与 ComfyUI 生图 / 生视频 | `E:\AIServices` |
| 11 | 实用工具集 | 工具集 | ATK 鼠标电量监控托盘工具与 818 复习资料等小工具 | `D:\project\tools` |

> 说明：目录扫描时排除了第三方软件、模型 / 缓存目录、项目备份、空目录与重复副本（如 `D:\project\新建文件夹\learning-platform` 为旧副本）。

## 本地开发

```bash
npm install
npm run dev       # http://localhost:4321/labs/
npm run build     # 输出到 dist/
npm run preview   # 预览构建产物
```

> 需要 Node.js ≥ 22.23.4（本地使用 Node 26 LTS，CI 使用 Node 26）。站点配置了 `base: '/labs'` 以匹配 GitHub Pages 项目站点路径。

## 目录结构

```text
src/
  data/projects.ts          # 全部项目资料（名称、简介、亮点、技术栈、路径）
  layouts/BaseLayout.astro  # 页面骨架、SEO、字体与全局脚本
  components/
    SiteHeader.astro        # 顶栏
    SiteFooter.astro        # 页脚
    ProjectCard.astro       # 项目卡片
    ProjectCover.astro      # 11 套按项目生成的 SVG 封面图案
  pages/
    index.astro             # 首页：Hero / 项目档案（筛选 + 搜索）/ 技术栈 / 关于
    projects/[slug].astro   # 项目详情页
    404.astro               # 404 页面
  styles/global.css         # 设计变量与基础样式
public/favicon.svg
.github/workflows/deploy.yml
```

## 如何新增或修改项目

1. 打开 `src/data/projects.ts`，在 `projects` 数组中新增 / 编辑一项（`cover` 可选 `radar`、`islands`、`mesh`、`bars`、`checklist`、`formula`、`compass`、`stack`、`loop`、`terminal`、`blocks`）。
2. 若新增了分类，在 `categories` 中补充并在 `CategoryId` 中加入对应 id。
3. `npm run dev` 本地确认后提交推送，GitHub Actions 会自动发布。

## 许可

站点代码以 MIT 许可开源；各项目的介绍文字整理自对应项目的 README、架构文档与源码。