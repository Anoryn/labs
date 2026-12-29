#!/usr/bin/env node
/**
 * 从 GitHub 同步每个项目的最新版本号，写入 src/data/versions.json。
 *
 * 取值优先级：
 *   1. GitHub 最新 Release（正式版，非 draft / prerelease）
 *   2. GitHub 最新版本号 Tag
 *   3. 仓库默认分支上的版本清单（package.json / Cargo.toml）
 *   4. 仓库 README / 配置文件中的版本声明（如 Dawdle Town）
 *   5. 上一次同步成功的缓存，最后才是内置兜底值
 *
 * Token 读取顺序：VERSIONS_TOKEN → GITHUB_TOKEN → GH_TOKEN → 本机 `gh auth token`。
 * 没有 token 时仍可同步公开仓库；私有仓库会沿用 versions.json 中上次同步的结果。
 */
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const SCRIPT_DIR = path.dirname(fileURLToPath(import.meta.url));
const OUTPUT_FILE = path.resolve(SCRIPT_DIR, '../src/data/versions.json');

/** @type {Array<{slug: string; repo: string; manifests?: string[]; readme?: RegExp; fallback?: string}>} */
const SOURCES = [
  { slug: 'aegirn', repo: 'Anoryn/AEGIRN', fallback: 'v0.9.10' },
  { slug: 'dawdle-town', repo: 'Anoryn/dawdle-town', readme: /当前版本[：:]\s*([^\s（(]+)/, fallback: 'v0.13.0-E' },
  { slug: 'studia', repo: 'Anoryn/Studia', fallback: 'v1.0.16' },
  { slug: 'compendium', repo: 'Anoryn/compendium', manifests: ['package.json'], fallback: 'v1.0.0' },
  { slug: 'pulseboard', repo: 'Anoryn/Pulseboard', fallback: 'v1.0.1' },
  { slug: 'lumamesh', repo: 'Anoryn/LumaMesh', manifests: ['frontend/package.json'], fallback: 'v0.1.0' },
  { slug: 'nuitra', repo: 'Anoryn/Nuitra', manifests: ['apps/web/package.json'], fallback: 'v0.1.0' },
  { slug: 'tessera', repo: 'Anoryn/tessera-latex', fallback: 'v1.0.0' },
];

function resolveToken() {
  for (const key of ['VERSIONS_TOKEN', 'GITHUB_TOKEN', 'GH_TOKEN']) {
    const value = process.env[key]?.trim();
    if (value) return value;
  }
  try {
    return execFileSync('gh', ['auth', 'token'], {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
      timeout: 5000,
    }).trim();
  } catch {
    return '';
  }
}

const TOKEN = resolveToken();
const BASE_HEADERS = {
  'User-Agent': 'anoryn-labs-version-sync',
  'X-GitHub-Api-Version': '2022-11-28',
  ...(TOKEN ? { Authorization: `Bearer ${TOKEN}` } : {}),
};

async function github(endpoint, { raw = false } = {}) {
  const response = await fetch(`https://api.github.com${endpoint}`, {
    headers: {
      ...BASE_HEADERS,
      Accept: raw ? 'application/vnd.github.raw+json' : 'application/vnd.github+json',
    },
    signal: AbortSignal.timeout(15_000),
  });
  if (!response.ok) {
    const error = new Error(`GitHub API ${response.status} ${endpoint}`);
    error.status = response.status;
    throw error;
  }
  return raw ? await response.text() : await response.json();
}

function normalizeVersion(value) {
  const text = String(value ?? '').trim();
  if (!text) return '';
  return /^\d/.test(text) ? `v${text}` : text;
}

function isVersionTag(tag) {
  return /^v?\d+(?:\.\d+){0,3}(?:-[0-9A-Za-z.-]+)?$/.test(tag);
}

function parseVersion(value) {
  const text = value.replace(/^v/i, '');
  const [core, ...preParts] = text.split('-');
  const numbers = core.split('.').map((part) => Number.parseInt(part, 10) || 0);
  while (numbers.length < 3) numbers.push(0);
  return { numbers, pre: preParts.join('-') };
}

function compareVersions(a, b) {
  const pa = parseVersion(a);
  const pb = parseVersion(b);
  for (let i = 0; i < Math.max(pa.numbers.length, pb.numbers.length); i++) {
    const diff = (pa.numbers[i] ?? 0) - (pb.numbers[i] ?? 0);
    if (diff !== 0) return diff;
  }
  if (pa.pre === pb.pre) return 0;
  if (!pa.pre) return 1;
  if (!pb.pre) return -1;
  return pa.pre.localeCompare(pb.pre, 'en', { numeric: true });
}

async function readManifestVersion(repo, manifestPath) {
  const content = await github(`/repos/${repo}/contents/${manifestPath}`, { raw: true });
  if (manifestPath.endsWith('package.json')) {
    try {
      const parsed = JSON.parse(content);
      if (typeof parsed.version === 'string') return normalizeVersion(parsed.version);
    } catch {
      return '';
    }
  }
  if (manifestPath.endsWith('Cargo.toml')) {
    const match = content.match(/^\s*version\s*=\s*"([^"]+)"/m);
    if (match) return normalizeVersion(match[1]);
  }
  return '';
}

async function resolveVersion(source, repoInfo) {
  const { repo } = source;

  // 1. 最新 Release
  try {
    const release = await github(`/repos/${repo}/releases/latest`);
    if (release?.tag_name) {
      const version = normalizeVersion(release.tag_name);
      return {
        version,
        source: 'release',
        ref: release.tag_name,
        url: repoInfo && !repoInfo.private ? release.html_url : undefined,
      };
    }
  } catch (error) {
    if (error.status !== 404) throw error;
  }

  // 2. 最新版本号 Tag
  try {
    const tags = await github(`/repos/${repo}/tags?per_page=100`);
    const candidates = (Array.isArray(tags) ? tags : [])
      .map((tag) => tag.name)
      .filter(isVersionTag)
      .sort((a, b) => compareVersions(normalizeVersion(a), normalizeVersion(b)))
      .reverse();
    if (candidates.length > 0) {
      const tag = candidates[0];
      return {
        version: normalizeVersion(tag),
        source: 'tag',
        ref: tag,
        url: repoInfo && !repoInfo.private ? `${repoInfo.htmlUrl}/releases/tag/${encodeURIComponent(tag)}` : undefined,
      };
    }
  } catch (error) {
    if (error.status !== 404) throw error;
  }

  // 3. 仓库默认分支上的版本清单
  for (const manifestPath of source.manifests ?? []) {
    try {
      const version = await readManifestVersion(repo, manifestPath);
      if (version) {
        return {
          version,
          source: 'manifest',
          ref: manifestPath,
          url:
            repoInfo && !repoInfo.private
              ? `${repoInfo.htmlUrl}/blob/${encodeURIComponent(repoInfo.defaultBranch)}/${manifestPath}`
              : undefined,
        };
      }
    } catch (error) {
      if (error.status !== 404) throw error;
    }
  }

  // 4. README 中的版本声明
  if (source.readme) {
    try {
      const readme = await github(`/repos/${repo}/readme`, { raw: true });
      const match = readme.match(source.readme);
      if (match?.[1]) {
        return {
          version: normalizeVersion(match[1]),
          source: 'readme',
          ref: 'README',
          url: repoInfo && !repoInfo.private ? `${repoInfo.htmlUrl}/blob/${encodeURIComponent(repoInfo.defaultBranch)}/README.md` : undefined,
        };
      }
    } catch (error) {
      if (error.status !== 404) throw error;
    }
  }

  return null;
}

function loadPrevious() {
  try {
    return JSON.parse(readFileSync(OUTPUT_FILE, 'utf8'));
  } catch {
    return {};
  }
}

const previous = loadPrevious();
const today = new Date().toISOString().slice(0, 10);
const next = {};
let failures = 0;

for (const source of SOURCES) {
  const cached = previous[source.slug];

  let repoInfo = null;
  let resolved = null;
  try {
    repoInfo = await github(`/repos/${source.repo}`);
    resolved = await resolveVersion(source, {
      private: Boolean(repoInfo.private),
      defaultBranch: repoInfo.default_branch || 'main',
      htmlUrl: repoInfo.html_url || `https://github.com/${source.repo}`,
    });
  } catch (error) {
    failures++;
    const reason = error.status ? `HTTP ${error.status}` : error.message;
    console.warn(`! ${source.slug}: 无法读取 GitHub（${reason}），${cached ? '沿用上次同步结果' : '使用兜底版本'}`);
  }

  if (resolved) {
    const unchanged =
      cached &&
      cached.version === resolved.version &&
      cached.source === resolved.source &&
      cached.ref === resolved.ref &&
      cached.url === resolved.url;
    next[source.slug] = {
      version: resolved.version,
      source: resolved.source,
      ref: resolved.ref,
      repo: source.repo,
      ...(resolved.url ? { url: resolved.url } : {}),
      syncedAt: unchanged ? cached.syncedAt : today,
    };
    console.log(`✓ ${source.slug.padEnd(12)} ${resolved.version.padEnd(10)} (${resolved.source})`);
    continue;
  }

  if (cached?.version) {
    next[source.slug] = cached;
    continue;
  }

  const fallback = normalizeVersion(source.fallback || '');
  if (fallback) {
    next[source.slug] = {
      version: fallback,
      source: 'fallback',
      ref: 'fallback',
      repo: source.repo,
      syncedAt: today,
    };
    console.log(`~ ${source.slug.padEnd(12)} ${fallback.padEnd(10)} (fallback)`);
  }
}

const serialized = `${JSON.stringify(next, null, 2)}\n`;
let currentText = '';
try {
  currentText = readFileSync(OUTPUT_FILE, 'utf8');
} catch {
  // 首次生成
}
if (serialized !== currentText) {
  writeFileSync(OUTPUT_FILE, serialized, 'utf8');
  console.log(`已写入 ${path.relative(process.cwd(), OUTPUT_FILE)}`);
} else {
  console.log('版本信息无变化');
}
if (failures > 0) {
  console.log(`完成，其中 ${failures} 个仓库本次未能从 GitHub 刷新。`);
}