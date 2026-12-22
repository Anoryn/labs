export type CategoryId = 'desktop' | 'game' | 'learning' | 'miniapp' | 'ai' | 'tools';

export interface Category {
  id: CategoryId;
  label: string;
  en: string;
}

export const categories: Category[] = [
  { id: 'desktop', label: '桌面应用', en: 'Desktop' },
  { id: 'game', label: '游戏', en: 'Game' },
  { id: 'learning', label: '学习平台', en: 'Learning' },
  { id: 'miniapp', label: '小程序', en: 'Mini App' },
  { id: 'ai', label: 'AI 工具', en: 'AI Tools' },
  { id: 'tools', label: '工具集', en: 'Toolbox' },
];

export type CoverPattern =
  | 'radar'
  | 'islands'
  | 'mesh'
  | 'bars'
  | 'checklist'
  | 'formula'
  | 'compass'
  | 'stack'
  | 'loop'
  | 'terminal'
  | 'blocks';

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
  /** 详情页正文段落 */
  overview: string[];
  category: CategoryId;
  year: string;
  status: string;
  /** 本机项目所在路径（来自 D / E 盘扫描） */
  path: string;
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
    tagline: '为本机而生的个人安全监测与响应中枢',
    summary:
      '面向 Windows 的个人主机安全桌面应用。从进程、网络、DNS 到文件行为做统一采集，经事件流水线与规则检测生成风险告警，并支持证据回溯、关联调查与 AI 安全洞察。',
    overview: [
      'AEGIRN 是一套本地运行的个人安全系统，由 Tauri 2 桌面端、Rust 多 crate 后端服务与本地 SQLite 数据存储组成。它把主机上分散的进程、网络、DNS 与文件活动汇总成统一的安全事件，再交给规则引擎识别风险。',
      '后端以 Cargo Workspace 拆分出 18 个 crate：采集（collector-windows / collector-core）、事件模型、事件流水线、关联、检测、响应、存储、插件运行时、认证、审计、诊断与 LLM 等模块各司其职，作为一个 Windows 服务常驻运行。',
      '桌面端提供首页健康总览、安全提醒、安全洞察时间线、智能安全画像与设置 / 服务诊断五个主入口：风险按低、中、高、严重四级呈现，可下钻到风险证据、进程归因与关联调查；智能安全模块则接入本地大模型，生成本机个人画像。',
      '项目同时在工程治理上下了功夫：存储容量预算、WAL 配额、证据对账、按引用保留策略与历史遗留数据清理，确保长时间运行下数据库不会无序膨胀。',
    ],
    category: 'desktop',
    year: '2026',
    status: '活跃开发',
    path: 'D:\\AEGIRN',
    accent: '#22d3ee',
    accent2: '#6366f1',
    cover: 'radar',
    monogram: 'AE',
    featured: true,
    highlights: [
      'Rust Workspace 拆分 18 个 crate：采集、检测、关联、响应、存储、LLM 各司其职',
      '规则检测覆盖网络连接、DNS 与进程行为，支持风险分级、证据引用与关联时间线',
      'Tauri 2 + React 18 + Ant Design 5 + ECharts 桌面端，浅 / 深色主题跟随 Windows 系统',
      '内置容量治理与数据保留：存储预算、WAL 配额、证据对账与按引用保留策略',
      '接入本地大模型的 AI 安全洞察：个人画像、分析历史与模型服务可用性',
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
      { label: '后端', value: 'Rust Workspace · 18 个 crate' },
      { label: '前端', value: 'React 18 + Ant Design 5 + ECharts' },
      { label: '数据', value: 'SQLite（WAL）本地存储' },
    ],
  },
  {
    slug: 'dawdle-town',
    name: 'Dawdle Town · 慢慢小镇',
    en: 'Dawdle Town',
    tagline: '一座全服共享的慢节奏小镇经营游戏',
    summary:
      '种地、加工、摆摊、串门点赞——和所有玩家一起把破落小村建设成繁华家园。基于 Godot 4.8 打造的第一人称 3D 异步联机经营游戏。',
    overview: [
      '《Dawdle Town · 慢慢小镇》是一款面向 PC（Steam，Windows 首发）的异步联机、共享小镇经营、轻社交 MMO 游戏，使用 Godot 4.8 + GDScript 开发，写实乡村 3D 美术搭配纯第一人称视角。',
      '世界由 7 个连续开放的区域组成：中央农场、中心小镇、北部森林、东部湖泊、西部草原、南部山地与远郊过渡区，玩家可以无缝步行、穿越地形与水体。现实 20 分钟等于游戏 1 天，每季 28 天、每年 112 天，昼夜、四季与天气由 WorldTimeManager、DayNightSystem、SeasonSystem 与 WeatherSystem 统一驱动。',
      '玩法覆盖农场种植、畜舍养殖（鸡、牛、羊的购买、喂养、清洁、成长、生产与繁殖）、野外采集（30 种资源、90 个品质变体、358 个确定性采集点）以及完整的钓鱼系统（9 状态状态机、14 个鱼点、22 种鱼），并串联加工、订单、商店、委托、图鉴、成就与 NPC 对话等经营链路。',
      '美术由 Blender 后台脚本程序化建模并导出 GLB：2K PBR 地表、四层混合地表着色器、风动植被、三级 LOD 橡树与内嵌 Noto Sans SC 可变字重字体，共同构成统一的设计系统。',
    ],
    category: 'game',
    year: '2026',
    status: 'v0.13.0-E · 持续迭代',
    path: 'E:\\Dawdle Town',
    accent: '#fbbf24',
    accent2: '#34d399',
    cover: 'islands',
    monogram: 'DT',
    featured: true,
    highlights: [
      '7 个无缝连通的开放区域：中央农场、中心小镇、北部森林、东部湖泊、西部草原、南部山地与远郊过渡区',
      '动态世界：现实 20 分钟 = 游戏 1 天，四季 × 天气 × 昼夜完整模拟并随存档确定性恢复',
      '完整动物养殖与牧场经营：购买、分配畜舍、喂养、清洁、成长、生产与繁殖',
      '野外采集与资源生态：30 种资源、90 个品质变体、358 个确定性采集点',
      '完整钓鱼与淡水生态：9 状态状态机、14 个鱼点、22 种鱼、5 竿 3 线 3 钩 5 饵',
      'WorldNav 统一碰撞与全图 A* 导航，4 位 NPC 在 31 个真实目的地间自主漫游',
      '游戏内大地图、统一暖色乡村 UI 设计系统、玩家档案与 v6 存档兼容',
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
    slug: 'localstudy',
    name: 'LocalStudy',
    en: 'Local AI Learning Desktop',
    tagline: '数据全部留在本机的 AI 学习桌面应用',
    summary:
      '把本地大模型、RAG 知识库与学习计划、错题本、间隔复习装进一个 Windows 桌面端。混合检索（向量 + BM25 → RRF）→ 重排 → 流式生成，全程离线可用。',
    overview: [
      'LocalStudy 是一款本地 AI 学习桌面应用（Windows）：Tauri 2 桌面端 + 本地 Rust 后端。它把知识库问答、学习计划 / 打卡 / 错题 / 复习、AI 答疑与学习诊断整合在一个应用里，数据全部留在本机。',
      '知识库问答链路为：文档分块 → 1024 维向量嵌入（sqlite-vec 向量 KNN）+ jieba 分词 BM25 → RRF(k=60) 融合 → 重排 → 流式生成，支持上标引用、原文定位、KaTeX 公式、图片提问与多轮追问；可摄入 md、txt、pdf、docx、pptx、xlsx 及常见图片，后台任务支持进度、取消与失败重试。',
      '模型层不使用 Ollama，而是通过 OpenAI 兼容接口直连本地 llama.cpp（聊天 9931、嵌入 9932、重排 9933 三个端口）。应用启动时按需拉起模型服务，关闭窗口时最小化到系统托盘。',
      '学习平台包含学习计划、任务清单、每日打卡 / 补卡、番茄钟专注计时、错题本（CSV 导入导出）、SM-2 间隔重复复习、薄弱点分析、学习数据总览与消息中心；此外还有本地账号（Argon2id）、数据备份与在线恢复、全局搜索与单实例锁。',
    ],
    category: 'desktop',
    year: '2026',
    status: 'v0.1.0 · 持续迭代',
    path: 'E:\\Anoryn\\LocalStudy',
    accent: '#a78bfa',
    accent2: '#22d3ee',
    cover: 'mesh',
    monogram: 'LS',
    featured: true,
    highlights: [
      '混合检索 RAG：向量 + BM25 → RRF 融合 → 重排 → 流式生成，带引用与原文定位',
      '多格式摄入：Markdown / 文本 / PDF / Office 文档 / 图片，后台任务可取消、失败重试',
      '学习闭环：计划、任务、打卡、番茄钟、错题本、SM-2 间隔复习、薄弱点与诊断报告',
      '本地账号（Argon2id）、数据备份与在线恢复、全局搜索、系统托盘与单实例锁',
      'Tauri 2 · Rust（Axum 0.8）· React 19 · Mantine 9 · SQLite WAL + sqlite-vec · llama.cpp',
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
      { label: '形态', value: 'Windows 桌面应用（Tauri 2）' },
      { label: '前端', value: 'React 19 + Mantine 9 + Vite 8' },
      { label: '后端', value: 'Rust · Axum 0.8 · rusqlite · sqlite-vec · jieba-rs' },
      { label: '模型', value: 'llama.cpp（OpenAI 兼容 · 聊天 / 嵌入 / 重排三端口）' },
    ],
  },
  {
    slug: 'growth-os',
    name: 'Growth OS',
    en: 'Personal Growth Evaluation System',
    tagline: '回答“过去 30 天，你到底成长了什么？”',
    summary:
      '以身份、能力、成长证据、成长评分与成长报告为核心的个人成长评估系统。后端 NestJS + Prisma + MySQL + Redis，前端 Vue 3 + Naive UI。',
    overview: [
      'Growth OS 是一个“个人成长评估系统”，围绕五个核心概念展开：身份 Identity、能力 Capability、成长证据 Evidence、成长评分 Growth Score 与成长报告 Growth Report。它不是任务系统、笔记系统或知识库，核心目标是稳定回答：用户过去 30 天到底成长了什么？',
      '后端采用 NestJS + TypeScript + Prisma ORM + MySQL + Redis，按 Auth、Identity、Capability、Evidence、Growth 五个模块组织：JWT 登录与刷新令牌、身份与能力树、成长证据记录、成长重算、仪表盘聚合以及成长报告生成。',
      '前端 growth-os-web 使用 Vue 3 + TypeScript + Vite 8 + Naive UI + Tailwind CSS 4 + Pinia，接口类型通过 openapi-ts-request 从 OpenAPI 文档自动生成，保持前后端契约一致。',
    ],
    category: 'learning',
    year: '2026',
    status: 'V2.5 探索中',
    path: 'D:\\project\\Growth OS',
    accent: '#34d399',
    accent2: '#0ea5e9',
    cover: 'bars',
    monogram: 'GO',
    highlights: [
      '五维模型：身份 → 能力 → 成长证据 → 成长评分 → 成长报告',
      'GrowthModule 提供成长重算、仪表盘聚合与周期成长报告',
      'JWT 双令牌认证（访问令牌 + 刷新令牌）',
      '前端接口层由 OpenAPI 自动生成，前后端类型保持一致',
    ],
    stack: [
      'NestJS',
      'TypeScript',
      'Prisma',
      'MySQL',
      'Redis',
      'Docker',
      'Vue 3',
      'Naive UI',
      'Tailwind CSS 4',
      'Pinia',
      'Vite 8',
    ],
    facts: [
      { label: '后端', value: 'NestJS + Prisma + MySQL + Redis' },
      { label: '前端', value: 'Vue 3 + Naive UI + Tailwind CSS 4' },
      { label: '部署', value: 'Docker Compose' },
      { label: '结构', value: 'growth-os-server + growth-os-web' },
    ],
  },
  {
    slug: 'learning-platform',
    name: '学习复盘平台',
    en: 'Learning Platform',
    tagline: '把“学过什么”变成看得见的复盘闭环',
    summary:
      '面向个人学习与成长场景的复盘中台：计划创建、学习打卡、进度看板、AI 诊断、复盘记录、薄弱点处理与消息提醒。',
    overview: [
      '学习复盘平台（learning-platform）面向个人学习 / 成长场景，覆盖计划创建、学习打卡、进度看板、AI 诊断、复盘记录、薄弱点处理、消息提醒和偏好设置。',
      '技术栈为 Vue 3 + TypeScript + Vite + Pinia + Vue Router，UI 采用 Element Plus，图表使用 ECharts + vue-echarts。样式基于全局 CSS 变量与 scoped CSS 构建。',
      '请求层基于 fetch 做统一封装，接口调用由 openapi-ts-request 从 OpenAPI 文档自动生成，后端数据到前端模型的转换集中放在 domain 层完成。',
    ],
    category: 'learning',
    year: '2026',
    status: '持续迭代',
    path: 'D:\\project\\learning-platform',
    accent: '#60a5fa',
    accent2: '#a78bfa',
    cover: 'checklist',
    monogram: 'LP',
    highlights: [
      '学习计划 → 打卡 → 看板 → AI 诊断 → 复盘 → 薄弱点的完整链路',
      'Element Plus + ECharts 数据可视化看板',
      'OpenAPI 自动生成接口层，领域模型在 domain 层统一转换',
      '登录态页面统一挂载在 MainLayout 下，公开页直出',
    ],
    stack: [
      'Vue 3',
      'TypeScript',
      'Vite',
      'Pinia',
      'Vue Router',
      'Element Plus',
      'ECharts',
      'openapi-ts-request',
    ],
    facts: [
      { label: '类型', value: '学习复盘 Web 应用' },
      { label: 'UI', value: 'Element Plus + ECharts' },
      { label: '状态', value: 'Pinia（user / study）' },
      { label: '接口', value: 'OpenAPI 自动生成' },
    ],
  },
  {
    slug: 'exam-kb',
    name: '考研知识库',
    en: 'Kaoyan Knowledge Base',
    tagline: '把考研复习资料装进口袋的离线微信小程序',
    summary:
      '387 条本地知识条目，覆盖数学二、818 数据结构与英语作文。无后端、无云服务，自建 LaTeX 渲染器，支持搜索、收藏、笔记与学习报告。',
    overview: [
      '考研知识库是一款微信小程序，把考研复习资料装进口袋：数学二公式与做题模板、818 数据结构、英语作文素材，全部内置在本地，无需联网即可查阅。',
      '内容共 49 个本地 JSON 文件、387 条知识条目：高等数学 194、线性代数 60、数据结构 102、前置知识 31，含 52 条例题与 44 个代码块。数据结构按山西农业大学 818 大纲分层建设，数学按 80–90 分目标划定 P0–P3 优先级。',
      '功能包括知识分类浏览、公式详情（自建 LaTeX 子集渲染器）、全文搜索、四类收藏（知识点 / 词库 / 句型 / 作文）、浏览历史、自动保存笔记、学习报告、按累计使用时长划分的 10 级等级体系，以及浅色 / 深色主题。',
      '技术栈为 uni-app + Vue 3 + TypeScript + Pinia + Vite。构建脚本自动完成数据 JSON 校验、英语板块统计生成、主包知识摘要生成、编译与产物同步，并带数据校验脚本与类型检查。',
    ],
    category: 'miniapp',
    year: '2026',
    status: '可用',
    path: 'D:\\project\\math-show',
    accent: '#f472b6',
    accent2: '#fb923c',
    cover: 'formula',
    monogram: 'KB',
    featured: true,
    highlights: [
      '387 条知识条目 / 49 个 JSON 文件全量本地打包，零后端、零云服务',
      '自建 LaTeX 子集渲染器，公式与数学符号清晰呈现',
      '全文搜索、四类收藏、笔记自动保存、浏览历史与学习报告',
      '按累计使用时长升级的 10 级体系，浅色 / 深色双主题',
      '数据校验 + 索引生成的自动化构建流水线',
    ],
    stack: ['uni-app', 'Vue 3', 'TypeScript', 'Pinia', 'Vite', '微信小程序'],
    facts: [
      { label: '平台', value: '微信小程序' },
      { label: '内容', value: '49 个 JSON · 387 条知识条目' },
      { label: '科目', value: '数学二 / 818 数据结构 / 英语作文' },
      { label: '数据', value: '全本地，无后端' },
    ],
  },
  {
    slug: 'seqora',
    name: '循序行 Seqora',
    en: 'Seqora',
    tagline: '目标分数驱动的学习规划助手',
    summary:
      '不是待办，也不是日程表，而是一套学习策略系统：目标 → 学习策略 → 每日计划 → 学习记录 → 周期分析 → 动态调整。',
    overview: [
      '循序行（Seqora）是一款目标分数驱动的学习规划助手。它不是 Todo、日程管理或课程管理，而是学习策略系统，核心流程是：目标 → 学习策略 → 每日计划 → 学习记录 → 周期分析 → 动态调整。',
      '首页只回答一个问题：“今天应该学习什么”，而不是“今天有哪些待办”。目标在备考期间通常只配置一次，每日记录全部采用结构化数据，产品原则是帮助用户用最少时间获得目标分数。',
      '项目基于 uni-app（Vue 3 + TypeScript）构建，可发布到微信小程序、H5 等多端。页面覆盖引导、目标设置、策略草稿、每日计划、学习记录、进度更新、日历、统计、周复盘与学习详情，后端使用 uniCloud。',
    ],
    category: 'miniapp',
    year: '2026',
    status: '原型迭代',
    path: 'D:\\project\\Seqora',
    accent: '#2dd4bf',
    accent2: '#818cf8',
    cover: 'compass',
    monogram: 'SQ',
    highlights: [
      '产品主流程：目标 → 策略 → 计划 → 记录 → 分析 → 调整',
      '首页定位“今天应该学习什么”，弱化待办清单',
      '结构化每日记录 + 周复盘 + 进度统计 + 日历视图',
      'uni-app 多端发布，uniCloud 云开发',
    ],
    stack: ['uni-app', 'Vue 3', 'TypeScript', 'Vite', 'uniCloud'],
    facts: [
      { label: '形态', value: 'uni-app 多端应用（小程序 / H5）' },
      { label: '后端', value: 'uniCloud' },
      { label: '页面', value: '引导 / 目标 / 策略 / 计划 / 记录 / 复盘 / 统计等 13 个页面' },
      { label: '定位', value: '目标分数驱动的学习策略系统' },
    ],
  },
  {
    slug: 'koayan-app',
    name: '考研学习助手',
    en: 'Koayan App',
    tagline: '考研学习助手 · 微信小程序全栈项目',
    summary:
      'pnpm Monorepo 组织的小程序 + 服务端：小程序端覆盖知识库、练习、学习计划、统计与搜索；服务端基于 NestJS 10 + Prisma 5 + MySQL + Redis + JWT。',
    overview: [
      '考研学习助手（koayan-app）是一个微信小程序全栈项目，使用 pnpm workspace 拆分为 miniapp（小程序端）、server（服务端）与 shared（共享类型）三个包。',
      '小程序端包含首页、知识库（含计算机知识中心）、练习、学习计划、统计、搜索、科目选择、登录与个人中心等页面，并内置知识点数据与状态管理模块。',
      '服务端基于 NestJS 10 + Prisma 5 + MySQL + Redis：全局 JwtAuthGuard 鉴权（含 Redis 令牌黑名单）、ValidationPipe 参数校验、Swagger / OpenAPI 文档、统一响应拦截器，返回 { code, message, data, timestamp } 结构。',
    ],
    category: 'miniapp',
    year: '2026',
    status: '开发中',
    path: 'D:\\project\\stu',
    accent: '#38bdf8',
    accent2: '#34d399',
    cover: 'stack',
    monogram: 'KY',
    highlights: [
      'pnpm Monorepo：miniapp / server / shared 三包协作',
      '小程序端覆盖知识库、练习、计划、统计、搜索全流程',
      'NestJS 10 + Prisma 5 + MySQL + Redis + JWT + Swagger',
      '统一响应结构与全局鉴权守卫，接口文档自动生成',
    ],
    stack: [
      '微信小程序',
      'NestJS 10',
      'Prisma 5',
      'MySQL',
      'Redis',
      'JWT',
      'TypeScript',
      'pnpm workspace',
    ],
    facts: [
      { label: '结构', value: 'pnpm Monorepo（miniapp / server / shared）' },
      { label: '服务端', value: 'NestJS 10 + Prisma 5 + Swagger' },
      { label: '数据', value: 'MySQL + Redis' },
      { label: '鉴权', value: 'JWT + Redis 黑名单' },
    ],
  },
  {
    slug: 'study-os',
    name: 'Study OS',
    en: 'Learning Operating System',
    tagline: '长期维护的学习操作系统',
    summary:
      '不是待办软件，也不是课程表，而是围绕 Goal → Plan → Task → Session → Statistics 构建数据闭环的学习操作系统。',
    overview: [
      'Study OS 是一款长期维护的学习操作系统（Learning Operating System）。它不是传统的待办软件，也不是简单的课程表，而是围绕 Goal → Plan → Task → Session → Statistics 构建完整的数据闭环。',
      '项目采用 Feature First 架构：pages 只负责页面状态、生命周期与 UI，业务逻辑沉入 features、services、hooks 与 store；云函数按领域拆分为 login、user、plan、task、session、statistics，数据存储基于微信云开发 CloudBase。',
      '配套文档覆盖架构基线、领域模型、CloudBase 数据库设计、云函数边界、页面地图、全局状态边界与数据流规范，为后续长期迭代定下边界。',
    ],
    category: 'learning',
    year: '2026',
    status: '架构基线完成',
    path: 'D:\\project\\StudyOS',
    accent: '#fb7185',
    accent2: '#f59e0b',
    cover: 'loop',
    monogram: 'SO',
    highlights: [
      '数据闭环：Goal → Plan → Task → Session → Statistics',
      'Feature First 分层架构，页面与业务逻辑解耦',
      '微信云开发 CloudBase + 按领域划分的云函数',
      '完整的架构 / 领域 / 页面 / 状态设计文档',
    ],
    stack: ['React 18', 'TypeScript', 'Zustand', '微信云开发 CloudBase', '云函数'],
    facts: [
      { label: '架构', value: 'Feature First' },
      { label: '数据层', value: '微信云开发 CloudBase' },
      { label: '云函数', value: 'login / user / plan / task / session / statistics' },
      { label: '核心闭环', value: 'Goal → Plan → Task → Session → Statistics' },
    ],
  },
  {
    slug: 'ai-services',
    name: '本地 AI 服务套件',
    en: 'Local AI Services',
    tagline: '一行脚本拉起本地 AI 全家桶',
    summary:
      '一组 Windows 一键脚本 + Python 客户端：本地聊天、RAG 知识库（bge-m3 嵌入 + bge-reranker 重排 + Open WebUI）与 ComfyUI 生图 / 生视频，按 12GB 显存约束编排。',
    overview: [
      '本地 AI 服务套件是一组面向 Windows 的启动脚本与工具集，把本机零散的模型服务编排成“双击即用”的本地 AI 工作站，并按 12GB 显存这一硬约束安排使用方式。',
      '三个一键入口：本地聊天（llama.cpp 兼容 OpenAI 接口，端口 9931）、知识库（bge-m3 嵌入 9932 + bge-reranker-v2-m3 重排 9933 + Open WebUI 8080，开启混合检索与外部重排）、生图视频（ComfyUI 8188，自动等待端口就绪后打开浏览器）。',
      'comfy_client.py 是纯标准库实现的 ComfyUI 客户端，命令行即可文生图（Z-Image Turbo）、文生视频 / 图生视频（Wan 2.2 TI2V-5B），也可作为 Python 模块导入；另有 stop-rag.bat 一键停止 RAG 服务。',
    ],
    category: 'ai',
    year: '2026',
    status: '日常使用',
    path: 'E:\\AIServices',
    accent: '#f97316',
    accent2: '#eab308',
    cover: 'terminal',
    monogram: 'AI',
    highlights: [
      '三个“一键”入口：本地聊天 / 知识库 / 生图视频',
      'RAG 栈：bge-m3 嵌入 + bge-reranker-v2-m3 重排 + Open WebUI 混合检索',
      'comfy_client.py 纯标准库调用 ComfyUI，支持文生图、文生视频与图生视频',
      '脚本内置端口就绪探测与自动打开浏览器',
    ],
    stack: [
      'Windows Batch',
      'Python',
      'llama.cpp',
      'Open WebUI',
      'ComfyUI',
      'bge-m3',
      'bge-reranker-v2-m3',
      'Z-Image Turbo',
      'Wan 2.2',
    ],
    facts: [
      { label: '形态', value: 'Windows 一键脚本 + Python 客户端' },
      { label: '聊天服务', value: 'llama.cpp · 127.0.0.1:9931' },
      { label: '知识库', value: '嵌入 9932 · 重排 9933 · Open WebUI 8080' },
      { label: '生图 / 视频', value: 'ComfyUI 8188 · Z-Image Turbo / Wan 2.2 TI2V-5B' },
    ],
  },
  {
    slug: 'tools',
    name: '实用工具集',
    en: 'Handy Tools',
    tagline: '解决具体小问题的自用小工具集合',
    summary:
      'ATK 无线鼠标电量与系统监控托盘工具（Python + PyInstaller 打包）、山西农业大学 818 数据结构考研复习资料 HTML 与 PDF 生成脚本等。',
    overview: [
      '这里收纳了一些解决具体问题的自用小工具，每一个都来自真实的使用场景。',
      'ATKMonitor（atk_monitor.py）是一个 Windows 系统托盘常驻工具：实时显示 ATK 无线鼠标电量、下载速度与内存占用；托盘图标动态绘制内存环形进度；支持一键清理内存（EmptyWorkingSet）与 --debug-hid 报文调试，已用 PyInstaller 打包为单文件 ATKMonitor.exe。',
      '考研复习资料方面，整理了山西农业大学 818 数据结构考研复习资料（HTML），并配合 Puppeteer 脚本生成 PDF 版本；目录内还有 ATK 调试增强脚本与依赖清单。',
    ],
    category: 'tools',
    year: '2026',
    status: '持续收集',
    path: 'D:\\project\\tools',
    accent: '#94a3b8',
    accent2: '#22d3ee',
    cover: 'blocks',
    monogram: 'TL',
    highlights: [
      'ATKMonitor：系统托盘常驻，实时显示鼠标电量 / 网速 / 内存',
      '托盘图标动态环形进度 + 一键清理内存',
      'PyInstaller 单文件打包，开箱即用',
      '818 数据结构复习资料 HTML → PDF 生成流水线',
    ],
    stack: ['Python', 'hidapi', 'psutil', 'pystray', 'Pillow', 'PyInstaller', 'Puppeteer', 'Node.js'],
    facts: [
      { label: '语言', value: 'Python / Node.js' },
      { label: '产物', value: 'ATKMonitor.exe · 818 数据结构复习资料' },
      { label: '打包', value: 'PyInstaller 单文件' },
      { label: '来源', value: '日常自用小工具合集' },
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