export type CategoryId = 'desktop' | 'game' | 'miniapp';

export interface Category {
  id: CategoryId;
  label: string;
  en: string;
}

export const categories: Category[] = [
  { id: 'desktop', label: '桌面应用', en: 'Desktop' },
  { id: 'game', label: '游戏', en: 'Game' },
  { id: 'miniapp', label: '小程序', en: 'Mini App' },
];

export type CoverPattern = 'radar' | 'islands' | 'mesh' | 'formula';

export interface ProjectFact {
  label: string;
  value: string;
}

export interface Project {
  slug: string;
  name: string;
  en: string;
  tagline: string;
  /** 卡片上的简介，2–3 句 */
  summary: string;
  /** 详情页概览：每段只讲一件事，保持精简 */
  overview: string[];
  category: CategoryId;
  year: string;
  status: string;
  accent: string;
  accent2: string;
  cover: CoverPattern;
  monogram: string;
  featured?: boolean;
  highlights: string[];
  stack: string[];
  facts: ProjectFact[];
  /** 仅收录可公开访问的仓库地址 */
  github?: string;
}

export const projects: Project[] = [
  {
    slug: 'aegirn',
    name: 'AEGIRN 安全中枢',
    en: 'AEGIRN Security',
    tagline: '盯住本机异常的 Windows 安全控制台',
    summary:
      '一个跑在 Windows 上的本地安全监控工具。它收集进程、网络、DNS 和文件活动，按规则产生分级告警，能回溯证据、关联事件，还接入了本地大模型做安全分析。',
    overview: [
      'AEGIRN 是我给自己电脑写的一套安全监控。桌面端用 Tauri 2 + React 18，后端是 Rust 写的 18 个 crate，数据全部存在本地 SQLite 里。',
      '它把进程、网络、DNS 和文件行为收上来，按规则判断有没有风险。告警分低、中、高、严重四级，点进去能看到证据、是哪个进程触发的，以及相关的其他事件。',
      '另外接入了本地大模型，可以生成这台机器的安全画像。存储做了容量预算和过期清理，挂在后台跑久了数据库也不会一直胀。',
    ],
    category: 'desktop',
    year: '2026',
    status: '活跃开发',
    accent: '#0e7490',
    accent2: '#4f46e5',
    cover: 'radar',
    monogram: 'AE',
    featured: true,
    highlights: [
      '桌面端 Tauri 2 + React 18，后端 Rust 18 个 crate，数据存本地 SQLite',
      '监控进程、网络、DNS 和文件行为，规则命中后给出低到严重四级告警',
      '可以顺着告警看证据、查进程、看关联事件',
      '防护开关在界面上就能改，改完写审计日志；支持托盘常驻和高危告警弹窗',
      '接了本地大模型，用来生成本机的安全画像',
      '存储有容量预算、WAL 配额和过期清理，方便长期挂着跑',
    ],
    stack: [
      'Rust',
      'Tauri 2',
      'React 18',
      'TypeScript',
      'Ant Design',
      'ECharts',
      'SQLite',
      'ETW',
      'Zustand',
      'TanStack Query',
    ],
    facts: [
      { label: '形态', value: '桌面应用 + Windows 服务' },
      { label: '后端', value: 'Rust · 18 个 crate' },
      { label: '前端', value: 'React 18 + Ant Design 5 + ECharts' },
      { label: '数据', value: '本地 SQLite（WAL）' },
    ],
  },
  {
    slug: 'dawdle-town',
    name: 'Dawdle Town · 慢慢小镇',
    en: 'Dawdle Town',
    tagline: '慢节奏的第一人称小镇经营游戏',
    summary:
      '在 Godot 4.8 里做的第一人称 3D 小镇经营游戏。种地、养殖、采集、钓鱼，加工和摆摊卖东西，还能去镇上找四位 NPC 聊天送礼。',
    overview: [
      '《Dawdle Town · 慢慢小镇》用 Godot 4.8 和 GDScript 写，目标是做成 PC 上异步联机的共享小镇经营游戏，Windows 先上。',
      '地图是 7 块连在一起的区域：中央农场、中心小镇、北部森林、东部湖泊、西部草原、南部山地和远郊。现实 20 分钟过一天，一季 28 天，四季、天气和昼夜都会跟着变。',
      '能玩的东西包括种地、养鸡牛羊、采野果草药和矿、钓鱼，然后拿去加工、做订单、卖钱。美术模型基本是用 Blender 脚本批量生成再导出的 GLB。',
    ],
    category: 'game',
    year: '2026',
    status: 'v0.13.0-E · 持续迭代',
    accent: '#b45309',
    accent2: '#047857',
    cover: 'islands',
    monogram: 'DT',
    featured: true,
    highlights: [
      '7 块连在一起的区域，可以一路走过去，不用读条',
      '现实 20 分钟等于游戏里一天，四季、天气、昼夜都在变',
      '种地、养鸡牛羊、采集、钓鱼都能玩，后面接着加工、订单和商店',
      '14 个鱼点、22 种鱼，钓鱼有咬钩和收线的操作',
      'NPC 会在镇上和野外自己走动，能对话、送礼、接委托',
      '自带大地图和一套暖色调的乡村 UI，存档兼容到 v6',
    ],
    stack: [
      'Godot 4.8',
      'GDScript',
      'Blender 5.3',
      'GLSL',
      'GLB',
      '3D Art Pipeline',
    ],
    facts: [
      { label: '类型', value: '异步联机 · 共享小镇经营 · 轻社交 MMO' },
      { label: '平台', value: 'PC（Steam，Windows 首发）' },
      { label: '引擎', value: 'Godot 4.8 stable + GDScript' },
      { label: '当前版本', value: 'v0.13.0-E' },
    ],
  },
  {
    slug: 'studia',
    name: 'Studia',
    en: 'Local AI Learning Desktop',
    tagline: '装在电脑里的本地 AI 学习工具',
    summary:
      'Windows 桌面应用。本地跑大模型做知识库问答，顺带管学习计划、打卡、错题本和复习。文档和对话都不出本机，断网也能用。',
    overview: [
      'Studia 是一个 Windows 桌面端：Tauri 2 做外壳，前端 React 19，后端是 Rust 写的 Axum 服务。模型用 llama.cpp 在本地跑，文档和对话都不离开这台电脑。',
      '问答走的是混合检索：文档切块后建向量索引，同时做 BM25 关键词检索，两路结果合并再重排，最后流式输出答案，带引用和原文定位。支持 md、txt、pdf、docx、pptx、xlsx 和图片。',
      '学习这块有计划、任务、打卡、番茄钟、错题本、SM-2 间隔复习和薄弱点统计。账号、备份、全局搜索、托盘常驻这些也都有，还接了 GitHub Releases 自动更新。',
    ],
    category: 'desktop',
    year: '2026',
    status: 'v1.0.0 · 持续迭代',
    accent: '#6d28d9',
    accent2: '#0e7490',
    cover: 'mesh',
    monogram: 'ST',
    featured: true,
    github: 'https://github.com/Anoryn/Studia',
    highlights: [
      '问答带引用，能点回原文位置；公式、图片提问、多轮追问都支持',
      '支持 md / txt / pdf / docx / pptx / xlsx 和图片导入，后台任务可取消、可重试',
      '学习计划、打卡、番茄钟、错题本、间隔复习、学习诊断都有',
      '多账号数据分开存，会话可以同步到服务端，也能导出成 Markdown',
      '模型服务由应用自己拉起，设置页改完地址和密钥立即生效',
      '有 NSIS 安装包，也支持应用内检查更新',
    ],
    stack: [
      'Tauri 2',
      'Rust',
      'Axum',
      'SQLite',
      'sqlite-vec',
      'React 19',
      'TypeScript',
      'Mantine 9',
      'Zustand',
      'Vite 8',
      'llama.cpp',
    ],
    facts: [
      { label: '形态', value: 'Windows 桌面应用（Tauri 2 · NSIS 安装包）' },
      { label: '前端', value: 'React 19 + Mantine 9 + Vite 8' },
      { label: '后端', value: 'Rust · Axum 0.8 · rusqlite · sqlite-vec · jieba-rs' },
      { label: '模型', value: 'llama.cpp（本地 · 聊天 / 嵌入 / 重排）' },
      { label: '更新', value: 'GitHub Releases 应用内自动更新' },
    ],
  },
  {
    slug: 'compendium',
    name: 'Compendium · 考研知识库',
    en: 'Kaoyan Knowledge Base',
    tagline: '离线可用的考研复习微信小程序',
    summary:
      '一个不联网也能查的考研复习小程序。数学二公式、818 数据结构、英语作文都打包在本地，共 387 条内容，还能做笔记、收藏、背句型。',
    overview: [
      'Compendium 是我备考时写的微信小程序，把数学二、818 数据结构和英语作文的资料都塞进了包里，断网也能翻。',
      '内容一共 49 个 JSON、387 条：高数 194 条，线代 60 条，数据结构 102 条，高中前置知识 31 条，里面有 52 道例题和 44 段代码。',
      '公式是用自己写的 LaTeX 子集渲染器画的。另外有全文搜索、收藏、自动保存笔记、学习计划、学习报告和 10 级等级。知识库和作文放在分包里，主包只留常用页面。',
    ],
    category: 'miniapp',
    year: '2026',
    status: '可用',
    accent: '#be185d',
    accent2: '#c2410c',
    cover: 'formula',
    monogram: 'CP',
    featured: true,
    github: 'https://github.com/Anoryn/compendium',
    highlights: [
      '387 条内容全在本地，没有后端，不联网也能用',
      '自写的 LaTeX 渲染器，数学公式和符号显示正常',
      '全文搜索、四类收藏、笔记自动保存、浏览历史和学习报告',
      '英语主题词库、常用句型、大小作文模板都收进来了',
      '知识库、搜索、作文拆成 pkg-content 分包，主包只留常用页面',
      '构建前自动校验数据，生成英语统计和知识摘要',
    ],
    stack: ['uni-app', 'Vue 3', 'TypeScript', 'Pinia', 'Vite', '微信小程序'],
    facts: [
      { label: '平台', value: '微信小程序' },
      { label: '内容', value: '49 个 JSON · 387 条知识条目' },
      { label: '科目', value: '数学二 / 818 数据结构 / 英语作文' },
      { label: '架构', value: '主包 + pkg-content 内容分包' },
      { label: '数据', value: '全本地，无后端' },
    ],
  },
];

export const featuredProjects = projects.filter((p) => p.featured);

export function getCategory(id: CategoryId): Category {
  return categories.find((c) => c.id === id) ?? categories[0];
}

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getNeighbors(slug: string): { prev: Project; next: Project } {
  const index = projects.findIndex((p) => p.slug === slug);
  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  return { prev, next };
}

export function allTech(): string[] {
  const set = new Set<string>();
  for (const p of projects) for (const t of p.stack) set.add(t);
  return [...set].sort((a, b) => a.localeCompare(b, 'en'));
}