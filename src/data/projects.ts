import versionsData from './versions.json';

export type CategoryId = 'desktop' | 'game' | 'miniapp' | 'web' | 'library';

export interface Category {
  id: CategoryId;
  label: string;
  en: string;
}

export const categories: Category[] = [
  { id: 'desktop', label: '桌面应用', en: 'Desktop' },
  { id: 'game', label: '游戏', en: 'Game' },
  { id: 'miniapp', label: '小程序', en: 'Mini App' },
  { id: 'web', label: 'Web 应用', en: 'Web App' },
  { id: 'library', label: '组件库', en: 'Library' },
];

export type CoverPattern =
  | 'radar'
  | 'islands'
  | 'mesh'
  | 'formula'
  | 'pulse'
  | 'beacon'
  | 'folio'
  | 'tiles';

export interface ProjectFact {
  label: string;
  value: string;
}

export type VersionSource = 'release' | 'tag' | 'manifest' | 'readme' | 'fallback';

export interface ProjectVersion {
  version: string;
  source: VersionSource;
  ref: string;
  repo: string;
  url?: string;
  syncedAt: string;
}

type VersionsFile = Record<string, ProjectVersion>;
const versions = versionsData as VersionsFile;

export interface Project {
  slug: string;
  /** GitHub 仓库（owner/name），版本号从这里同步，不一定是公开仓库 */
  repo: string;
  name: string;
  en: string;
  tagline: string;
  /** 卡片上的简介，2–3 句 */
  summary: string;
  /** 详情页概览：每段只讲一件事，保持精简 */
  overview: string[];
  category: CategoryId;
  year: string;
  /** 项目状态，不包含版本号（版本号由 GitHub 同步） */
  status: string;
  /** 由 scripts/sync-versions.mjs 从 GitHub 同步得到，不手写 */
  version?: string;
  versionUrl?: string;
  versionSource?: VersionSource;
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

type ProjectSeed = Omit<Project, 'version' | 'versionUrl' | 'versionSource'>;

const projectSeeds: ProjectSeed[] = [
  {
    slug: 'aegirn',
    repo: 'Anoryn/AEGIRN',
    name: 'AEGIRN 安全中枢',
    en: 'AEGIRN Security',
    tagline: '既能盯住异常、也能出手处置的 Windows 安全中枢',
    summary:
      '面向 Windows 的个人主机安全监测与响应工作台。后台服务用 ETW 采集进程、网络、DNS、文件和注册表活动并产生分级告警；V2 又加入了 YARA 扫描、反勒索、文件隔离与网络阻断。',
    overview: [
      'AEGIRN 是我给自己电脑写的一套安全监测与响应系统。桌面端用 Tauri 2 + React 18，后端是 Rust 写的 17 个 crate：一个 Axum 本机 API 和一个 Windows 服务，数据全部存在本地 SQLite 里。',
      '它通过 Windows ETW 采集进程、文件、网络、DNS 和注册表持久化活动，按规则检测、关联并聚合成低到严重四级告警，点进去能看到证据、是哪个进程触发的，以及相关的其他事件。',
      'V2 把防线往前推了一步：新增 YARA-X 多规则集扫描、文件身份与信誉名单、12 类可配置行为规则、反勒索评分与诱捕备份、WFP 动态网络阻断、威胁情报库和响应编排。前端扩成 17 个安全控制台页面，还附带 Minifilter 文件驱动源码与本机 LLM 辅助研判。',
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
      '桌面端 Tauri 2 + React 18，后端 Rust 17 个 crate：Axum 本机 API 与 Windows 服务 AegirnService',
      'ETW 采集进程、文件、网络、DNS 与注册表持久化活动，规则检测后聚合成分级告警',
      'YARA-X 多规则集 + 单文件 / 目录 / 全盘扫描，支持进度、取消、分类与报告导出',
      '12 类可配置行为规则与反勒索组合评分：高频写入、重命名、熵变化和诱捕文件',
      '统一响应编排：高风险动作先确认，支持文件隔离 / 恢复、进程终止与 WFP 网络阻断，全程写审计',
      '前端安全控制台扩到 17 页；附带 Minifilter 驱动源码、Ed25519 更新包验签与本机 LLM 辅助研判',
    ],
    stack: [
      'Rust',
      'Tauri 2',
      'React 18',
      'TypeScript',
      'Ant Design 5',
      'ECharts',
      'SQLite',
      'ETW',
      'YARA-X',
      'WFP',
      'Axum',
      'Zustand',
      'TanStack Query',
    ],
    facts: [
      { label: '形态', value: '桌面应用 + Windows 服务' },
      { label: '后端', value: 'Rust · 17 个 crate（Axum · Tokio · SQLx）' },
      { label: '前端', value: 'React 18 + Ant Design 5 + ECharts' },
      { label: '数据', value: '本地 SQLite（WAL）' },
    ],
    github: 'https://github.com/Anoryn/AEGIRN',
  },
  {
    slug: 'dawdle-town',
    repo: 'Anoryn/dawdle-town',
    name: 'Dawdle Town · 慢慢小镇',
    en: 'Dawdle Town',
    tagline: '慢节奏的第一人称小镇经营游戏',
    summary:
      '在 Godot 4.8 里做的单机第一人称 3D 小镇经营游戏。七片相连的区域可以一路走过去，种地、养殖、采集、钓鱼，加工、接订单、卖钱，还能去镇上找四位 NPC 聊天送礼。',
    overview: [
      '《Dawdle Town · 慢慢小镇》用 Godot 4.8 和 GDScript 写，是一款单机第一人称小镇经营游戏，目标平台是 Windows。',
      '地图是 7 块连在一起的区域：中央农场、中心小镇、北部森林、东部湖泊、西部草原、南部山地和远郊过渡区。现实 20 分钟过一天，一季 28 天，四季、七种天气和昼夜都会跟着变，NPC 和动物也会在全图范围自己活动。',
      '能玩的东西包括种地、养鸡牛羊、采野果草药和矿、钓鱼，然后拿去加工、做订单、卖钱。3D 美术模型基本是用 Blender 脚本批量生成再导出的 GLB，存档已经迭代到 v6，带多档案和滚动备份。',
    ],
    category: 'game',
    year: '2026',
    status: '开发中',
    accent: '#b45309',
    accent2: '#047857',
    cover: 'islands',
    monogram: 'DT',
    featured: true,
    highlights: [
      '七区开放世界无缝连通：中央农场、中心小镇、北部森林、东部湖泊、西部草原、南部山地和远郊过渡区',
      '现实 20 分钟等于游戏 1 天、一季 28 天；四季地表变化、七种天气与昼夜循环',
      '种植与加工、鸡 / 牛 / 羊养殖、七区采集，以及 14 个鱼点、22 种鱼的完整钓鱼流程',
      '4 位村民 NPC 有日程、好感与送礼，31 个真实目的地全图 A* 寻路自主漫游',
      'WorldNav 统一碰撞与导航，鸡 / 牛 / 羊各有物种行为；自带大地图与暖色乡村 UI',
      '多玩家档案、默认存档与个人槽位、自动滚动备份与损坏恢复，存档兼容到 v6',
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
      { label: '类型', value: '单机 · 第一人称 · 小镇经营 / 模拟' },
      { label: '平台', value: 'Windows' },
      { label: '引擎', value: 'Godot 4.8（GDScript · Forward+）' },
      { label: '存档', value: 'v6 · 多档案 + 自动滚动备份' },
    ],
  },
  {
    slug: 'studia',
    repo: 'Anoryn/Studia',
    name: 'Studia',
    en: 'Local-First AI Learning Desktop',
    tagline: '资料不出本机的 AI 知识库与论文写作助手',
    summary:
      'Windows 桌面应用。本地跑大模型做知识库问答和论文写作，文档、对话和草稿都留在自己电脑上，断网也能用。',
    overview: [
      'Studia 是一个 Windows 桌面端：Tauri 2 做外壳，前端 React 19，后端是 Rust 写的 Axum 服务。模型用 llama.cpp 在本地跑，也兼容 OpenAI 接口，文档和对话都不离开这台电脑。',
      '问答走混合检索：文档切块后建向量索引，同时做 BM25 关键词检索，两路结果合并再重排，最后流式输出带引用的答案。支持 md、txt、pdf、docx、pptx、xlsx 和图片导入。',
      'v1.0.16 起把入口收拢到首页、对话、论文和知识库：首页聚合最近对话、最近文档与当前论文；论文写作台支持课程论文、毕业论文、开题报告、文献综述和期刊论文，能逐章写作，也可以让 AI 润色、续写和拆分小节提纲。',
    ],
    category: 'desktop',
    year: '2026',
    status: '持续迭代',
    accent: '#6d28d9',
    accent2: '#0e7490',
    cover: 'mesh',
    monogram: 'ST',
    featured: true,
    github: 'https://github.com/Anoryn/Studia',
    highlights: [
      '本地优先：向量 + BM25 混合检索、重排、流式回答，答案带引用并能回看原文',
      '论文写作台：五种论文类型自动生成章节提纲与目标字数，支持增删章节、逐章写作和 Markdown 预览',
      'AI 写作辅助：润色当前章节、续写正文、拆分小节结构，结果可以直接插入编辑器',
      '支持 md / txt / pdf / docx / pptx / xlsx 和图片导入，后台任务可取消、可重试',
      '首页聚合最近对话、最近文档和当前论文，问答并入 AI 助手并带会话历史侧栏',
      '多账号数据分开存，按模块导出 / 导入备份，草稿自动保存在本机并导出 Markdown，支持应用内更新',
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
      { label: '模型', value: 'llama.cpp（本地）或 OpenAI 兼容接口' },
    ],
  },
  {
    slug: 'compendium',
    repo: 'Anoryn/compendium',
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
  {
    slug: 'pulseboard',
    repo: 'Anoryn/Pulseboard',
    name: 'Pulseboard',
    en: 'Local Project Board',
    tagline: '把本地代码项目的健康状况收进一块看板',
    summary:
      '面向 Windows 的本地项目看板。选一个存放代码的文件夹，就能在同一页看到各项目的 Git 改动、最近提交、TODO / FIXME / HACK 待办和项目状态；扫描全程只读，不用账号也不联网。',
    overview: [
      'Pulseboard 是一个本地优先的桌面看板：Tauri 2 做外壳，Rust 负责扫描与评估，React 19 画界面，扫描结果缓存在本地 SQLite 里。',
      '选定项目根目录后，它会自动发现子项目，汇总 Git 未提交改动、最近提交、TODO / FIXME / HACK 标记、文件数和语言技术栈，再按可调规则给出项目状态与优先级。',
      '界面提供卡片和列表两种视图，可按状态筛选、搜索、排序；点开项目抽屉能看提交记录、待办和备注，可一键在资源管理器或编辑器打开。还能按需调用本机 llama.cpp 模型，为单个项目生成可随时停止的洞察分析。',
    ],
    category: 'desktop',
    year: '2026',
    status: '可用',
    accent: '#dc2626',
    accent2: '#2563eb',
    cover: 'pulse',
    monogram: 'PB',
    featured: true,
    github: 'https://github.com/Anoryn/Pulseboard',
    highlights: [
      '选择存放代码的根目录后自动发现项目，扫描全程只读，不修改任何文件',
      '汇总 Git 未提交改动与最近提交、TODO / FIXME / HACK 待办、文件数、语言与技术栈',
      '按可调规则评估项目状态和优先级，支持状态筛选、关键词搜索与多种排序',
      '卡片 / 列表双视图；项目详情抽屉展示提交、待办和备注，可打开资源管理器或编辑器',
      '按需接入本机 llama.cpp 生成项目洞察，流式输出、可随时停止，只调用 127.0.0.1',
      '规则、忽略目录、本地模型和 GitHub 检查更新都能在设置里改；附带 pulseboard-cli 命令行',
    ],
    stack: ['Tauri 2', 'Rust', 'React 19', 'TypeScript', 'Vite 6', 'SQLite', 'llama.cpp', 'pnpm'],
    facts: [
      { label: '形态', value: 'Windows 桌面应用（Tauri 2）' },
      { label: '扫描', value: '只读 · 无需账号 · 本地缓存' },
      { label: 'AI 洞察', value: '按需调用本机 llama.cpp（127.0.0.1）' },
      { label: '分发', value: 'GitHub Releases 下载 EXE' },
    ],
  },
  {
    slug: 'lumamesh',
    repo: 'Anoryn/LumaMesh',
    name: 'LumaMesh · 近光',
    en: 'LumaMesh',
    tagline: '不用云端的局域网聊天主机与客户端',
    summary:
      '局域网聊天工具「近光」：一台设备跑 Go 主机，其他设备用桌面端或手机连进来配对、实时聊天。消息存在本机 SQLite，不经过公网服务器。',
    overview: [
      'LumaMesh（近光）想做同一局域网里的设备发现、配对和实时聊天，不依赖云端账号或公网服务器。第一版采用主机模式：一台设备运行 Go 写的服务，其他客户端通过局域网连上来。',
      '主机用一次性六位配对码完成配对，签发可撤销的设备令牌，数据库只存令牌的 SHA-256 哈希。消息经 WebSocket 广播，先落 SQLite 再推送，断线重连后能按最后一条消息 ID 补齐历史。',
      '客户端是 React 19 + TypeScript + Vite，已接入 Capacitor Android 包装层，同一套界面可以打成 APK，也能作为 PWA 安装。目前跑通到 M0–M2 的聊天闭环，文件传输接口已经预留，流式上传、mDNS 发现和端到端加密还在后续里程碑里。',
    ],
    category: 'desktop',
    year: '2026',
    status: '早期开发',
    accent: '#ca8a04',
    accent2: '#6366f1',
    cover: 'beacon',
    monogram: 'LM',
    featured: true,
    highlights: [
      '主机模式：一台设备运行 Go 服务，其他终端通过同一套 HTTP + WebSocket 协议接入',
      '一次性六位配对码 + 可撤销设备令牌，服务端只保存令牌的 SHA-256 哈希',
      '单房间实时聊天：消息先写 SQLite 再广播，断线重连后按最后一条消息补齐历史',
      'React 19 + TypeScript 客户端，带在线设备列表、消息搜索和连接状态提示',
      '已接入 Capacitor Android 包装层，同一套界面可打成 APK，也能作为 PWA 安装',
      '文件传输接口已预留，流式上传、断点续传、mDNS 发现与端到端加密在后续里程碑补齐',
    ],
    stack: ['Go', 'React 19', 'TypeScript', 'Vite', 'WebSocket', 'SQLite', 'Capacitor', 'PWA'],
    facts: [
      { label: '形态', value: 'Go 主机 + React 客户端（桌面 / Android / PWA）' },
      { label: '通信', value: '局域网 HTTP + WebSocket' },
      { label: '数据', value: '本地 SQLite（纯 Go 驱动）' },
      { label: '当前阶段', value: 'M0–M2 聊天闭环 · 文件传输待实现' },
      { label: '安全', value: '一次性配对码 · 设备令牌可撤销' },
    ],
  },
  {
    slug: 'nuitra',
    repo: 'Anoryn/Nuitra',
    name: 'Nuitra · 技术博客',
    en: 'Nuitra Editorial Blog',
    tagline: '给夜晚留一盏灯的编辑型技术博客',
    summary:
      '一个可以自己写、自己发的全栈技术博客。Next.js 前端配 Go + Gin API 和 MySQL，支持注册登录、Markdown 写作与图片上传、本地 / 云端草稿、发布与下架、标签归档、搜索和 RSS。',
    overview: [
      'Nuitra 是一个编辑型技术博客，前端用 Next.js 15 + React 19，后端是 Go + Gin，数据放在 MySQL 8.4，仓库里的 docker compose 可以一键把数据库和示例文章拉起来。',
      '写文章走 /write：基于 Vditor 的 Markdown 编辑器支持分栏与预览，可以设置标题、摘要、封面和阅读时间；草稿同时保留本地副本和云端版本，发布、更新、下架都在 /manage 里完成。',
      '读者端有首页精选、文章详情、标签归档、搜索和 RSS 订阅，支持浅色 / 深色主题。账号用 bcrypt 存密码，随机会话令牌只存哈希并走 HttpOnly Cookie，默认 30 天会话。',
    ],
    category: 'web',
    year: '2026',
    status: '可用',
    accent: '#4338ca',
    accent2: '#db2777',
    cover: 'folio',
    monogram: 'NT',
    featured: true,
    highlights: [
      '前端 Next.js 15 + React 19，后端 Go + Gin + GORM，数据库 MySQL 8.4，Docker Compose 一键启动',
      '注册登录与会话：bcrypt 密码哈希、服务端会话令牌只存哈希、HttpOnly Cookie，默认 30 天',
      'Vditor Markdown 写作：分栏 / 预览、封面与摘要、封面图上传、预计阅读时间设置',
      '本地草稿与云端草稿双保险，支持发布、更新、下架并回到云端草稿，我的文章支持分页',
      '读者端提供首页精选、标签筛选、全站搜索、文章详情和 RSS 订阅，支持浅色 / 深色主题',
      'REST API 覆盖文章、标签、认证与图片上传，带测试与健康检查；初始化脚本自带示例文章',
    ],
    stack: ['Next.js 15', 'React 19', 'TypeScript', 'Vditor', 'Go', 'Gin', 'GORM', 'MySQL 8.4', 'Docker Compose'],
    facts: [
      { label: '形态', value: '全栈 Web 应用（前后端分离）' },
      { label: '前端', value: 'Next.js 15 + React 19 + TypeScript' },
      { label: '后端', value: 'Go 1.22 + Gin + GORM' },
      { label: '数据', value: 'MySQL 8.4（Docker Compose）' },
      { label: '功能', value: 'Markdown 写作 · 草稿 · 发布 · 标签 · RSS' },
    ],
  },
  {
    slug: 'tessera',
    repo: 'Anoryn/tessera-latex',
    name: 'Tessera · 小程序公式组件',
    en: 'tessera-latex',
    tagline: '不依赖 WebView 的微信小程序 LaTeX 渲染组件',
    summary:
      '从考研知识库小程序里拆出来的公式渲染组件。用纯 WXML + WXSS 排版数学公式，不依赖 WebView、KaTeX、字体文件或网络，零运行时依赖，装上就能离线渲染。',
    overview: [
      'Tessera（包名 tessera-latex）源自 Compendium 里自写的公式渲染器，后来独立成一个面向原生微信小程序的 LaTeX 渲染组件库，用 TypeScript 写成，带完整的类型声明。',
      '它不借用 WebView，也不依赖 KaTeX / MathJax 或字体文件，而是用 WXML + WXSS 直接排版：提供块级公式 formula-view、中文与 $...$ 混排的 inline-math-text 和底层递归节点 formula-node 三个原生组件。',
      '分数、上下标、根号、积分求和、矩阵 / cases、重音和 155 个符号映射都覆盖了，还针对手机窄屏做了 \\quad 语义分行、按宽度估算自动折行和超宽片段横向滚动。已在 387 条真实知识内容上做过回归，构建产物约 64 KB。',
    ],
    category: 'library',
    year: '2026',
    status: '可用',
    accent: '#0d9488',
    accent2: '#f59e0b',
    cover: 'tiles',
    monogram: 'TS',
    featured: true,
    github: 'https://github.com/Anoryn/tessera-latex',
    highlights: [
      '纯 WXML + WXSS 排版，不依赖 WebView、DOM、KaTeX / MathJax、字体文件或网络请求',
      '三个原生组件：块级公式、中文与行内公式混排、底层递归节点，覆盖常用数学语法',
      '支持分数、上下标、n 次根号、积分 / 求和 / 极限、7 种矩阵与 cases、重音与文本命令',
      '针对移动端窄屏：按 \\quad 语义分行、按宽度估算自动折行、中文只在标点处断行、超宽片段横向滚动兜底',
      '零运行时依赖，TypeScript 编写并附完整 .d.ts；构建产物 32 个文件约 64 KB',
      '在 Compendium 的 49 个知识文件、387 条真实内容上完成回归，含 67 项 node:test 测试',
    ],
    stack: ['TypeScript', '微信小程序', 'WXML', 'WXSS', 'Node.js'],
    facts: [
      { label: '形态', value: '微信小程序原生自定义组件' },
      { label: '包名', value: 'tessera-latex（npm 包结构）' },
      { label: '产物', value: '32 个文件 · 约 64 KB' },
      { label: '依赖', value: '零运行时依赖' },
      { label: '验证', value: '387 条真实语料 · 67 项测试' },
    ],
  },
];

export const projects: Project[] = projectSeeds.map((seed) => {
  const synced = versions[seed.slug];
  return {
    ...seed,
    version: synced?.version,
    versionUrl: synced?.url,
    versionSource: synced?.source,
  };
});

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