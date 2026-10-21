/**
 * 把 content/（Git submodule，指向文章仓库）里的 Markdown
 * 转换成站点可以直接消费的 JSON。
 *
 * 运行：npm run content
 */
import { promises as fs } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { execFileSync } from 'node:child_process'
import matter from 'gray-matter'
import MarkdownIt from 'markdown-it'
import markdownItMark from 'markdown-it-mark'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')
const CONTENT_DIR = path.join(ROOT, 'content')
const OUT_DIR = path.join(ROOT, 'src', 'generated')
const IMAGE_OUT_DIR = path.join(ROOT, 'public', 'content-images')

const IMAGE_EXTENSIONS = new Set(['.png', '.jpg', '.jpeg', '.webp', '.gif', '.svg', '.avif'])

const warnings = []
const warn = (message) => warnings.push(message)

const md = new MarkdownIt({
  html: true,
  linkify: true,
  breaks: true,
})
md.use(markdownItMark)

let imageIndex = new Map()

function toPosix(value) {
  return value.split(path.sep).join('/')
}

function stripBom(value) {
  return value.replace(/^﻿/, '')
}

async function walk(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true })
  const files = []

  for (const entry of entries) {
    if (entry.name.startsWith('.')) continue
    const fullPath = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      files.push(...await walk(fullPath))
    } else {
      files.push(fullPath)
    }
  }

  return files
}

async function collectImages(files) {
  const index = new Map()

  for (const file of files) {
    if (!IMAGE_EXTENSIONS.has(path.extname(file).toLowerCase())) continue

    const relPath = toPosix(path.relative(CONTENT_DIR, file))
    const basename = path.basename(file)
    const url = `/content-images/${relPath.split('/').map(encodeURIComponent).join('/')}`

    if (index.has(basename)) {
      warn(`图片重名，使用第一个：${basename}`)
    } else {
      index.set(basename, { relPath, url })
    }

    const target = path.join(IMAGE_OUT_DIR, relPath)
    await fs.mkdir(path.dirname(target), { recursive: true })
    await fs.copyFile(file, target)
  }

  return index
}

function parseFrontmatter(raw, relPath) {
  try {
    const parsed = matter(raw)
    if (parsed.data && typeof parsed.data === 'object' && !Array.isArray(parsed.data)) {
      return { data: parsed.data, body: parsed.content }
    }

    warn(`frontmatter 格式不标准，已忽略：${relPath}`)
    return { data: {}, body: raw.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/, '') }
  } catch (error) {
    warn(`frontmatter 解析失败，已跳过：${relPath}（${error.message}）`)
    return { data: {}, body: raw.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/, '') }
  }
}

function extractTitle(body, fallback) {
  const lines = body.split(/\r?\n/)
  const firstContentIndex = lines.findIndex(line => line.trim() !== '')

  if (firstContentIndex !== -1 && /^#\s+/.test(lines[firstContentIndex])) {
    const title = lines[firstContentIndex].replace(/^#\s+/, '').trim()
    lines.splice(firstContentIndex, 1)
    return { title, body: lines.join('\n') }
  }

  return { title: fallback, body }
}

function classify(relPath) {
  const withoutExt = relPath.replace(/\.md$/i, '')
  const parts = withoutExt.split('/')
  const top = parts[0]
  const slug = parts[parts.length - 1]

  if (/^\d{4}$/.test(top)) {
    return {
      section: 'writing',
      year: Number(top),
      type: parts.includes('读后感') ? 'reading' : 'daily',
      slug,
    }
  }

  if (top === '理财') return { section: 'finance', year: null, type: 'finance', slug }
  if (top === '阅读书单' || top === '待读清单') return { section: 'reading', year: null, type: 'reading-list', slug: top }
  if (top === '建站历史') return { section: 'site', year: null, type: 'site', slug: '建站历史' }

  return { section: 'other', year: null, type: 'other', slug }
}

function getGitDate(relPath) {
  try {
    const result = execFileSync('git', ['log', '-1', '--format=%cs', '--', relPath], {
      cwd: CONTENT_DIR,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim()

    return /^\d{4}-\d{2}-\d{2}$/.test(result) ? result : null
  } catch {
    return null
  }
}

function preprocessMarkdown(source, relPath) {
  let result = source

  // Obsidian 图片嵌入：![[Pasted image 2025....png]]
  result = result.replace(/!\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (match, target, alt) => {
    const name = target.trim()
    const image = imageIndex.get(path.basename(name))

    if (image) {
      return `![${alt || name}](${image.url})`
    }

    warn(`缺少图片：${name}（${relPath}）`)
    return `\n> 图片待补充：${name}\n`
  })

  // Obsidian callout：> [!NOTE] -> > **笔记**
  result = result.replace(/^>[ \t]*\[!([A-Za-z]+)\][ \t]*(.*)$/gm, (match, kind, rest) => {
    const labels = {
      note: 'NOTE',
      tip: 'TIP',
      warning: 'WARNING',
      important: 'IMPORTANT',
      caution: 'CAUTION',
      quote: 'QUOTE',
    }
    const label = labels[kind.toLowerCase()] || kind.toUpperCase()
    return `> **${label}**${rest ? ` ${rest}` : ''}`
  })

  return result
}

function normalizeDate(value) {
  if (!value) return null
  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    return value.toISOString().slice(0, 10)
  }
  return String(value).slice(0, 10)
}

function makeExcerpt(html) {
  const text = html
    .replace(/<pre[\s\S]*?<\/pre>/gi, ' ')
    // 摘要里去掉 Obsidian callout 的 NOTE / TIP 标签，只保留正文
    .replace(/<blockquote[^>]*>\s*<p><strong>[^<]*<\/strong><br\s*\/?>/gi, '<blockquote><p>')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&[a-z]+;/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim()

  return {
    text,
    excerpt: text.slice(0, 120) + (text.length > 120 ? '…' : ''),
  }
}

async function processMarkdown(file) {
  const relPath = toPosix(path.relative(CONTENT_DIR, file))
  const raw = stripBom(await fs.readFile(file, 'utf8'))
  const { data, body } = parseFrontmatter(raw, relPath)

  const fallbackTitle = path.basename(file, path.extname(file))
  const meta = classify(relPath)

  // 只有文章（writing）把首个 H1 当作标题并移除；
  // 书单、理财、建站历史这类文档保留正文里的 H1/H2。
  const extracted = meta.section === 'writing'
    ? extractTitle(body, data.title ? String(data.title) : fallbackTitle)
    : { title: data.title ? String(data.title) : fallbackTitle, body }

  const title = String(extracted.title).trim() || fallbackTitle

  const explicitDate = normalizeDate(data.date)
  const gitDate = getGitDate(relPath)
  // 显示日期：优先用 frontmatter；否则只在 Git 提交年份与文章年份一致时采用，
  // 避免把 2025 年写的文章显示成 2026 年的提交日期。
  const date = explicitDate
    || (gitDate && meta.year && Number(gitDate.slice(0, 4)) === meta.year ? gitDate : null)

  const html = md.render(preprocessMarkdown(extracted.body, relPath))
  const { text, excerpt } = makeExcerpt(html)
  const characters = text.replace(/\s/g, '').length

  return {
    id: relPath.replace(/\.md$/i, ''),
    sourcePath: relPath,
    title,
    slug: meta.slug,
    section: meta.section,
    year: meta.year,
    type: meta.type,
    date,
    sortDate: explicitDate || gitDate,
    path: meta.section === 'writing' ? `/writing/${meta.year}/${meta.slug}` : null,
    html,
    excerpt,
    characters,
    readingMinutes: Math.max(1, Math.round(characters / 400)),
  }
}

function ensureUniquePaths(articles) {
  const seen = new Set()

  for (const article of articles) {
    if (!article.path) continue
    if (!seen.has(article.path)) {
      seen.add(article.path)
      continue
    }

    const original = article.path
    let suffix = 2
    while (seen.has(`${original}-${suffix}`)) suffix += 1
    article.path = `${original}-${suffix}`
    seen.add(article.path)
    warn(`文章路径重复，已改为：${article.path}（原：${original}）`)
  }
}

async function main() {
  const files = await walk(CONTENT_DIR)
  const markdownFiles = files.filter(file => /\.md$/i.test(file))

  if (!markdownFiles.length) {
    throw new Error('content/ 里没有 Markdown 文件。请先执行 git submodule update --init --recursive')
  }

  imageIndex = await collectImages(files)

  const docs = []
  for (const file of markdownFiles) {
    docs.push(await processMarkdown(file))
  }

  const articles = docs.filter(doc => doc.section === 'writing')
  ensureUniquePaths(articles)

  articles.sort((a, b) => {
    // 年份是第一维度：新年份永远排在旧年份前面。
    if (a.year !== b.year) return (b.year || 0) - (a.year || 0)

    const aDate = a.date || a.sortDate || ''
    const bDate = b.date || b.sortDate || ''
    if (aDate !== bDate) return bDate.localeCompare(aDate)

    return a.title.localeCompare(b.title, 'zh-CN')
  })

  const readingOrder = ['阅读书单', '待读清单']
  const reading = docs
    .filter(doc => doc.section === 'reading')
    .sort((a, b) => readingOrder.indexOf(a.slug) - readingOrder.indexOf(b.slug))

  const finance = docs.filter(doc => doc.section === 'finance')
  const site = docs.filter(doc => doc.section === 'site')
  const other = docs.filter(doc => doc.section === 'other')

  const years = [...new Set(articles.map(article => article.year))].sort((a, b) => b - a)

  const payload = {
    generatedAt: new Date().toISOString(),
    articles,
    reading,
    finance,
    site,
    other,
    years,
    stats: {
      articles: articles.length,
      daily: articles.filter(article => article.type === 'daily').length,
      reading: articles.filter(article => article.type === 'reading').length,
      characters: articles.reduce((sum, article) => sum + article.characters, 0),
    },
  }

  await fs.mkdir(OUT_DIR, { recursive: true })
  await fs.writeFile(
    path.join(OUT_DIR, 'content.json'),
    `${JSON.stringify(payload, null, 2)}\n`,
    'utf8',
  )

  const { stats } = payload
  console.log(`内容构建完成：${stats.articles} 篇文章（日常 ${stats.daily} / 读后感 ${stats.reading}），`
    + `${reading.length} 个阅读文档，${finance.length} 个理财文档，${site.length} 个站点文档。`)

  if (other.length) {
    console.log(`未归类的 Markdown：${other.map(doc => doc.sourcePath).join('、')}`)
  }

  if (warnings.length) {
    console.warn('\n警告：')
    for (const warning of warnings) console.warn(`- ${warning}`)
  }
}

main().catch((error) => {
  console.error(error)
  process.exitCode = 1
})
