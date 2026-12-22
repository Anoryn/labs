export type CategoryId = 'desktop' | 'game' | 'miniapp' | 'ai';

export interface Category {
  id: CategoryId;
  label: string;
  en: string;
}

export const categories: Category[] = [
  { id: 'desktop', label: '桌面应用', en: 'Desktop' },
  { id: 'game', label: '游戏', en: 'Game' },
  { id: 'miniapp', label: '小程序', en: 'Mini App' },
  { id: 'ai', label: 'AI 工具', en: 'AI Tools' },
];

export type CoverPattern = 'radar' | 'islands' | 'mesh' | 'formula' | 'terminal';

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
      '桌面端提供首页健康总览、安全提醒、安全洞察时间线、智能安全画像与设置 / 服务诊断五个主入口：风险按低、中、高、严重四级呈现，可下钻到风险证据、进程归因与关联调查；智能安全模块则接入本地大模型，生成本机个人画像。此外还有防护策略开关（危险操作二次确认、局部刷新等）、系统托盘常驻与 Critical / High 告警通知。',
      '项目同时在工程治理上下了功夫：存储容量预算、WAL 配额、证据对账、按引用保留策略与历史遗留数据清理，并修复回填哈希、对账事务等证据完整性问题，确保长时间运行下数据库不会无序膨胀。',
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
      'Rust Workspace 拆分 18 个 crate：采集、检测、关联、响应、存储、LLM 各司其职',
      '规则检测覆盖网络连接、DNS 与进程行为，支持风险分级、证据引用与关联时间线',
      'Tauri 2 + React 18 + Ant Design 5 + ECharts 桌面端，浅 / 深色主题跟随 Windows 系统',
      '防护策略读写与运行时门控，策略变更写入审计；系统托盘三态与告警 Toast 定位',
      '内置容量治理与证据完整性：存储预算、WAL 配额、按引用保留、对账事务与回填修复',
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
    accent: '#b45309',
    accent2: '#047857',
    cover: 'islands',
    monogram: 'DT',
    featured: true,
    highlights: [
      '7 个无缝连通的开放区域：中央农场、中心小镇、北部森林、东部湖泊、西部草原、南部山地与远郊过渡区',
      '动态世界：现实 20 分钟 = 游戏 1 天，四季 × 天气 × 昼夜完整模拟并随存档确定性恢复',
      '完整动物养殖与牧场经营：购买、分配畜舍、喂养、清洁、成长、生产与繁殖',
      '野外采集与资源生态：30 种资源、90 个品质变体、358 个确定性采集点',
      '完整钓鱼与淡水生态：9 状态状态机、14 个鱼点、22 种鱼、5 竿 3 线 3 钩 5 饵',
      'WorldNav 统一碰撞（859 项静态障碍）与全图 A* 导航，4 位 NPC 在 31 个真实目的地间自主漫游',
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
    slug: 'studia',
    name: 'Studia',
    en: 'Local AI Learning Desktop',
    tagline: '数据全部留在本机的 AI 学习桌面应用',
    summary:
      '把本地大模型、RAG 知识库与学习计划、错题本、间隔复习装进一个 Windows 桌面端。混合检索（向量 + BM25 → RRF）→ 重排 → 流式生成，全程离线可用，并支持应用内自动更新。',
    overview: [
      'Studia 是一款本地 AI 学习桌面应用（Windows）：Tauri 2 桌面端 + 本地 Rust 后端（Axum）。它把知识库问答、学习计划 / 打卡 / 错题 / 复习、AI 答疑与学习诊断整合在一个应用里，数据全部留在本机。',
      '知识库问答链路为：文档分块（Markdown 按标题、纯文本按段落，单块不超过 400 字）→ 1024 维向量嵌入（sqlite-vec 向量 KNN）+ jieba 分词 BM25 → RRF(k=60) 融合 → 重排 → 流式生成，支持上标引用、原文定位、KaTeX 公式、图片提问与多轮追问；可摄入 md、txt、pdf、docx、pptx、xlsx 及常见图片，后台任务支持进度、取消与失败重试。',
      '模型层不使用 Ollama，而是通过 OpenAI 兼容接口直连本地 llama.cpp（聊天 9931、嵌入 9932、重排 9933 三个端口），模型地址与密钥在设置页保存后热生效，也可切换为任意 OpenAI 兼容 API。应用启动时按需拉起模型服务，关闭窗口时最小化到系统托盘。',
      '学习平台包含学习计划、任务清单、每日打卡 / 补卡、番茄钟专注计时、错题本（CSV 导入导出）、SM-2 间隔重复复习、薄弱点分析、学习数据总览与消息中心；此外还有本地账号（Argon2id）、多账号会话分区隔离、数据备份与在线恢复、全局搜索与单实例锁，并提供 NSIS 安装包与基于 GitHub Releases 的应用内自动更新。',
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
      '混合检索 RAG：向量 + BM25 → RRF(k=60) 融合 → 重排 → 流式生成，带引用与原文定位',
      '多格式摄入：Markdown / 文本 / PDF / Office 文档 / 图片，后台任务可取消、失败重试',
      '学习闭环：计划、任务、打卡、番茄钟、错题本、SM-2 间隔复习、薄弱点与诊断报告',
      '多账号会话本地分区隔离、对话会话服务端同步与全文搜索、数据备份与在线恢复',
      '应用内自动更新：GitHub Releases 分发、签名校验、安装后自动重启，另提供 NSIS 安装包',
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
      { label: '形态', value: 'Windows 桌面应用（Tauri 2 · NSIS 安装包）' },
      { label: '前端', value: 'React 19 + Mantine 9 + Vite 8' },
      { label: '后端', value: 'Rust · Axum 0.8 · rusqlite · sqlite-vec · jieba-rs' },
      { label: '模型', value: 'llama.cpp（OpenAI 兼容 · 聊天 / 嵌入 / 重排三端口）' },
      { label: '更新', value: 'GitHub Releases 应用内自动更新' },
    ],
  },
  {
    slug: 'compendium',
    name: 'Compendium · 考研知识库',
    en: 'Kaoyan Knowledge Base',
    tagline: '把考研复习资料装进口袋的离线微信小程序',
    summary:
      '49 个本地 JSON、387 条知识条目，覆盖数学二、818 数据结构与英语作文。无后端、无云服务，自建 LaTeX 渲染器，支持搜索、收藏、笔记、学习计划与学习报告。',
    overview: [
      'Compendium（考研知识库）是一款微信小程序，把考研复习资料装进口袋：数学二公式与做题模板、818 数据结构、英语作文素材，全部内置在本地，无需联网即可查阅。',
      '内容共 49 个本地 JSON 文件、387 条知识条目：高等数学 194（知识卡 154 + 做题模板 40）、线性代数 60（知识卡 48 + 做题模板 12）、数据结构 102（七章概念卡 + 36 节考点精讲 + 6 个大题模块）、前置知识 31，含 52 条例题与 44 个代码块。数据结构按山西农业大学 818 大纲分层建设，数学按 80–90 分目标划定 P0–P3 优先级。',
      '功能包括知识分类浏览、公式详情（自建 LaTeX 子集渲染器）、全文搜索、四类收藏（知识点 / 词库 / 句型 / 作文）、浏览历史、自动保存笔记、学习计划、学习报告、按累计使用时长划分的 10 级等级体系，以及英语主题词库、万能句型、大小作文模板与浅色 / 深色主题。',
      '工程上采用 uni-app 3 + Vue 3 + TypeScript + Pinia + Vite：主包只放首页 / 笔记 / 计划 / 报告 / 收藏，知识库、搜索、作文、词库与句型拆到内容分包 pkg-content，主包不携带全量数据；构建脚本自动完成数据校验、英语统计生成、知识摘要生成、编译与产物同步。',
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
      '387 条知识条目 / 49 个 JSON 文件全量本地打包，零后端、零云服务',
      '自建 LaTeX 子集渲染器，公式与数学符号清晰呈现',
      '全文搜索、四类收藏、笔记自动保存、学习计划、浏览历史与学习报告',
      '英语主题词库、万能句型、大小作文模板，作文素材一站备齐',
      '主包 + pkg-content 内容分包：主包只放首页 / 笔记 / 计划 / 报告 / 收藏',
      '数据校验 + 统计与摘要生成的自动化构建流水线',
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
  {
    slug: 'ai-services',
    name: '本地 AI 服务套件',
    en: 'Local AI Services',
    tagline: '一行脚本拉起本地 AI 全家桶',
    summary:
      '一组 Windows 一键脚本 + Python 客户端：本地聊天、RAG 知识库（bge-m3 嵌入 + bge-reranker 重排 + Open WebUI）与 ComfyUI 生图 / 生视频，按 12GB 显存约束编排。',
    overview: [
      '本地 AI 服务套件是一组面向 Windows 的启动脚本与工具集，把本机零散的模型服务编排成“双击即用”的本地 AI 工作站，并按 12GB 显存这一硬约束安排使用方式。',
      '三个一键入口：本地聊天（基于 llama.cpp 的 LlamaApp，OpenAI 兼容接口，端口 9931）、知识库（bge-m3 嵌入 9932 + bge-reranker-v2-m3 重排 9933 + Open WebUI 8080，开启混合检索与外部重排）、生图视频（ComfyUI 8188，自动等待端口就绪后打开浏览器）。',
      'comfy_client.py 是纯标准库实现的 ComfyUI 客户端，命令行即可文生图（Z-Image Turbo）、文生视频 / 图生视频（Wan 2.2 TI2V-5B），也可作为 Python 模块导入；另有 start-all.bat 与 stop-rag.bat 一键启停 RAG 服务。',
    ],
    category: 'ai',
    year: '2026',
    status: '日常使用',
    accent: '#c2410c',
    accent2: '#a16207',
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
      { label: '聊天服务', value: 'LlamaApp（llama.cpp）· 127.0.0.1:9931' },
      { label: '知识库', value: '嵌入 9932 · 重排 9933 · Open WebUI 8080' },
      { label: '生图 / 视频', value: 'ComfyUI 8188 · Z-Image Turbo / Wan 2.2 TI2V-5B' },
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