// Snapshot the translation source of supported third-party plugins into
// i18n/plugins/<pack>/source.json, read from a profile's installed copies.
//   dictionaries — keys of every locale registration dictionary (ja/en/zh per key); Korean is
//                  registered under the same namespace and keys via ctx.locale.register.
//   domText      — hardcoded UI strings (e.g. Chinese literals in plugins that do not use
//                  ctx.locale) plus optional template patterns and DOM root selectors.
// Package metadata (locale/ja.json and/or locale/en.json meta.title & meta.description) is
// captured into packageText / englishText so Plugins page descriptions translate as well.
//
//   node scripts/extract-plugins.mjs ["<profile>/node_modules"]
import { readFileSync, existsSync, writeFileSync, mkdirSync } from 'node:fs'
import { join, dirname, relative } from 'node:path'
import { homedir } from 'node:os'
import { fileURLToPath } from 'node:url'
import { registrations, skipString } from './source-resolve.mjs'

const HERE = dirname(fileURLToPath(import.meta.url))
const MODULES = process.argv[2] ?? join(process.env.DSH_HOME ?? join(homedir(), '.dsh'), 'profiles/desktop/node_modules')

const QWEN_STUDIO_SELECTORS = [
  '.q2',
  '.q2-overlay',
  '.h3page',
  '.h3player',
  '.h3tool',
  '.h3library',
  '.h3dialog',
  '.h3screen',
  'nav[aria-label="创作类型"]',
  'nav[aria-label="창작 유형"]',
  'figure[aria-label="生成的图片"]',
  'figure[aria-label="생성된 이미지"]',
]

const QWEN_STUDIO_PATTERNS = [
  { id: 'requestFailedStatus', match: '^请求失败 \\((.+)\\)$', source: '请求失败 ($1)' },
  { id: 'importFailedStatus', match: '^文件导入失败 \\((.+)\\)$', source: '文件导入失败 ($1)' },
  { id: 'maxMoreFiles', match: '^最多还可添加 (\\d+) 个文件$', source: '最多还可添加 $1 个文件' },
  { id: 'importingProgress', match: '^正在导入 (\\d+/\\d+) · (.+)$', source: '正在导入 $1 · $2' },
  { id: 'progressStepWithPhase', match: '^(.+?) · (\\d+) / (\\d+) 步$', source: '$1 · $2 / $3 步' },
  { id: 'progressStep', match: '^(\\d+) / (\\d+) 步$', source: '$1 / $2 步' },
  { id: 'viewCreationRecord', match: '^查看创作记录：(.+)$', source: '查看创作记录：$1' },
  { id: 'selectImage', match: '^选择图片：(.+)$', source: '选择图片：$1' },
  { id: 'viewImage', match: '^查看图片：(.+)$', source: '查看图片：$1' },
  { id: 'enableLora', match: '^启用 LoRA (.+)$', source: '启用 LoRA $1' },
  { id: 'loraWeight', match: '^LoRA 权重 (.+)$', source: 'LoRA 权重 $1' },
  { id: 'removeLora', match: '^移除 LoRA (.+)$', source: '移除 LoRA $1' },
  { id: 'latestVersion', match: '^ · 最新 (.+)$', source: ' · 最新 $1' },
  { id: 'checkedAt', match: '^ · 检查于 (.+)$', source: ' · 检查于 $1' },
  { id: 'rollbackConfirm', match: '^回滚插件到 (.+)？设置、预设和图库保留，完成后需手动重启。$', source: '回滚插件到 $1？设置、预设和图库保留，完成后需手动重启。' },
  { id: 'playVideoItem', match: '^播放 (.+)$', source: '播放 $1' },
  { id: 'playInChatItem', match: '^▶ 在对话中播放 (.+)$', source: '▶ 在对话中播放 $1' },
  { id: 'playNotStarted', match: '^播放未开始：(.+?)[。.]?\\s*可重试或下载 MP4。$', source: '播放未开始：$1。可重试或下载 MP4。' },
  { id: 'searchResource', match: '^搜索(.+)$', source: '搜索$1' },
  { id: 'availableResource', match: '^(.+)可选资源$', source: '$1可选资源' },
  { id: 'removeItem', match: '^移除(.+)$', source: '移除$1' },
  { id: 'selectItem', match: '^选择(.+)$', source: '选择$1' },
  { id: 'helpItem', match: '^(.+)说明$', source: '$1说明' },
]

const PLUGINS = [
  {
    pack: 'agy-link',
    package: 'dsh-agy-link',
    mode: 'dictionaries',
    pattern: /\bsafeRegister\(/g,
  },
  {
    pack: 'archive-manager',
    package: '@michengai/dsh-archive-manager',
    mode: 'dictionaries',
  },
  {
    pack: 'skills-manager',
    package: '@michengai/dsh-skills-manager',
    mode: 'dictionaries',
  },
  {
    pack: 'plugin-subscriptions',
    package: 'dsh-plugin-subscriptions',
    mode: 'dictionaries',
  },
  {
    pack: 'commandcode-provider',
    package: '@mars-sea/dsh-commandcode-provider',
    mode: 'dictionaries',
  },
  {
    pack: 'qwen-studio',
    package: 'dsh-qwen-studio',
    mode: 'domText',
    domSelectors: QWEN_STUDIO_SELECTORS,
    domPatterns: QWEN_STUDIO_PATTERNS,
  },
]

function clientEntry(manifest) {
  const client = manifest.exports?.['./client']
  return typeof client === 'string' ? client : client?.default
}

/** Collect every plain string literal carrying CJK characters from a bundled client file. */
function extractCjkLiterals(src) {
  const found = {}
  const CJK = /[\u4e00-\u9fff]/
  for (let i = 0; i < src.length; i++) {
    const c = src[i]
    if (c === '/' && src[i + 1] === '/') { i = src.indexOf('\n', i); if (i < 0) break; continue }
    if (c === '/' && src[i + 1] === '*') { i = src.indexOf('*/', i) + 1; continue }
    if (c !== '"' && c !== "'") continue
    const end = skipString(src, i)
    const raw = src.slice(i, end + 1)
    i = end
    if (!CJK.test(raw)) continue
    let value
    try { value = new Function(`return ${raw}`)() } catch { continue }
    if (typeof value !== 'string' || !CJK.test(value)) continue
    // Ignore CSS comments / font-family lists or long multi-line style blocks.
    if (value.includes('{') && value.includes('}') && value.includes(':')) continue
    found[value] = true
  }
  return Object.fromEntries(Object.keys(found).map((text) => [text, { zh: text }]))
}

const readMeta = (path) => (existsSync(path) ? JSON.parse(readFileSync(path, 'utf8')).meta ?? {} : {})

for (const plugin of PLUGINS) {
  const dir = join(MODULES, plugin.package)
  if (!existsSync(join(dir, 'package.json'))) {
    console.warn(`skip ${plugin.pack}: ${plugin.package} is not installed in ${MODULES}`)
    continue
  }
  const manifest = JSON.parse(readFileSync(join(dir, 'package.json'), 'utf8'))
  const src = readFileSync(join(dir, clientEntry(manifest)), 'utf8')
  const out = {
    package: plugin.package,
    version: manifest.version,
    mode: plugin.mode,
    ui: {},
    packageText: {},
    englishText: {},
  }
  const notes = []

  if (plugin.mode === 'dictionaries') {
    const { found, problems } = registrations(src, plugin.package, plugin.pattern)
    notes.push(...problems)
    for (const { ns, dicts } of found) {
      if (!dicts) continue
      const entry = (out.ui[ns] ??= {})
      const keySet = new Set([
        ...Object.keys(dicts.en ?? {}),
        ...Object.keys(dicts.ja ?? {}),
        ...Object.keys(dicts.zh ?? {}),
      ])
      for (const key of keySet) {
        const cur = entry[key] ?? {}
        if (typeof dicts.ja?.[key] === 'string') cur.ja = dicts.ja[key]
        if (typeof dicts.en?.[key] === 'string') cur.en = dicts.en[key]
        if (typeof dicts.zh?.[key] === 'string') cur.zh = dicts.zh[key]
        if (cur.ja !== undefined || cur.en !== undefined || cur.zh !== undefined) entry[key] = cur
      }
    }
  } else if (plugin.mode === 'domText') {
    out.domSelectors = plugin.domSelectors
    out.domText = extractCjkLiterals(src)
    out.domPatterns = Object.fromEntries(
      plugin.domPatterns.map((p) => [p.id, { match: p.match, zh: p.source }]),
    )
  }

  const jaMeta = readMeta(join(dir, 'locale/ja.json'))
  const enMeta = readMeta(join(dir, 'locale/en.json'))
  const zhMeta = readMeta(join(dir, 'locale/zh.json'))
  for (const field of ['description']) {
    if (typeof jaMeta[field] === 'string') {
      out.packageText[jaMeta[field]] = { en: enMeta[field] ?? '', zh: zhMeta[field] ?? '' }
    }
    if (typeof enMeta[field] === 'string') {
      out.englishText[enMeta[field]] = { zh: zhMeta[field] ?? '', ja: jaMeta[field] ?? '' }
    }
  }

  // Drop empty optional sections to keep source.json tidy.
  for (const field of ['packageText', 'englishText']) {
    if (Object.keys(out[field]).length === 0) delete out[field]
  }
  if (Object.keys(out.ui).length === 0) delete out.ui

  const file = join(HERE, `../i18n/plugins/${plugin.pack}/source.json`)
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, `${JSON.stringify(out, null, 1)}\n`)
  const uiKeys = Object.values(out.ui ?? {}).reduce((sum, entry) => sum + Object.keys(entry).length, 0)
  const domCount = Object.keys(out.domText ?? {}).length + Object.keys(out.domPatterns ?? {}).length
  const metaCount = Object.keys(out.packageText ?? {}).length + Object.keys(out.englishText ?? {}).length
  console.log(`${plugin.package}@${manifest.version}: ${Object.keys(out.ui ?? {}).length} namespaces, ${uiKeys} ui keys, ${domCount} dom entries, ${metaCount} meta texts → ${relative(process.cwd(), file)}`)
  for (const note of notes) console.warn(`warning: ${note}`)
}
