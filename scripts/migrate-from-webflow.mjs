/**
 * Webflow → Sanity migration script
 *
 * Reads the four CSV exports in /data and creates documents in Sanity for:
 *   - service        (Services CSV)
 *   - workProject    (Projects CSV)
 *   - blogPost       (ENCsiders CSV)
 *
 * Industries are not a separate schema type; the slug value from the
 * Industry column is stored as the `category` string on workProject.
 *
 * Run:
 *   node scripts/migrate-from-webflow.mjs
 *
 * Auth token is read from ~/.config/sanity/config.json (set by `sanity login`).
 * Override with:
 *   SANITY_API_TOKEN=sk... node scripts/migrate-from-webflow.mjs
 */

import fs   from 'fs'
import path from 'path'
import os   from 'os'
import { fileURLToPath } from 'url'
import { createRequire } from 'module'

const require   = createRequire(import.meta.url)
const __dirname = path.dirname(fileURLToPath(import.meta.url))
const DATA_DIR  = path.join(__dirname, '../data')

const { createClient } = require('@sanity/client')

// ─── Auth ────────────────────────────────────────────────────────────────────

function getToken() {
  if (process.env.SANITY_API_TOKEN) return process.env.SANITY_API_TOKEN
  try {
    const cfg = JSON.parse(fs.readFileSync(path.join(os.homedir(), '.config/sanity/config.json'), 'utf8'))
    if (cfg.authToken) return cfg.authToken
  } catch {}
  console.error('No Sanity auth token found.')
  console.error('Either run `npx sanity login` or set SANITY_API_TOKEN env var.')
  process.exit(1)
}

const client = createClient({
  projectId: 'l8j9n00g',
  dataset:   'production',
  apiVersion: '2024-01-01',
  token:     getToken(),
  useCdn:    false,
})

// ─── CSV parser ──────────────────────────────────────────────────────────────
// Handles quoted fields (including newlines and embedded commas inside quotes)

function parseCSV(text) {
  // Normalise line endings
  const src   = text.replace(/\r\n/g, '\n').replace(/\r/g, '\n')
  const rows  = []
  let row     = []
  let field   = ''
  let inQuote = false
  let i       = 0

  while (i < src.length) {
    const ch   = src[i]
    const next = src[i + 1]

    if (inQuote) {
      if (ch === '"' && next === '"') { field += '"'; i += 2; continue }
      if (ch === '"')                 { inQuote = false; i++; continue }
      field += ch; i++
    } else {
      if (ch === '"')  { inQuote = true; i++; continue }
      if (ch === ',')  { row.push(field); field = ''; i++; continue }
      if (ch === '\n') { row.push(field); rows.push(row); row = []; field = ''; i++; continue }
      field += ch; i++
    }
  }
  if (field || row.length) { row.push(field); rows.push(row) }
  return rows
}

function csvToObjects(filePath) {
  const text            = fs.readFileSync(filePath, 'utf8')
  const [header, ...data] = parseCSV(text)
  return data
    .filter(row => row.some(v => v.trim()))
    .map(row => Object.fromEntries(header.map((h, i) => [h.trim(), (row[i] ?? '').trim()])))
}

// ─── HTML → Portable Text ────────────────────────────────────────────────────

const HTML_ENTITIES = {
  '&amp;':   '&',  '&lt;':    '<',  '&gt;':    '>',
  '&quot;':  '"',  '&apos;':  "'",  '&nbsp;':  ' ',
  '&ldquo;': '\u201C', '&rdquo;': '\u201D', '&lsquo;': '\u2018', '&rsquo;': '\u2019',
  '&ndash;': '–',  '&mdash;': '—',  '&hellip;': '…', '&#x200D;': '',
  '&zwj;':   '',   '&#8203;': '',   '&#173;':  '',
}

function decodeEntities(str) {
  return str
    .replace(/&[a-z#0-9]+;/gi, m => HTML_ENTITIES[m] ?? m)
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCharCode(parseInt(h, 16)))
}

let _keyCounter = 0
function key() { return `k${(++_keyCounter).toString(36)}` }

/**
 * Very light HTML → Portable Text converter.
 * Handles the Webflow-exported HTML subset: p, h2, h3, h4, ul/ol/li,
 * strong/b, em/i, a, br, and generic inline tags (which are stripped).
 */
function htmlToBlocks(html) {
  if (!html) return []

  // Strip <style>, <script>, Webflow boilerplate divs entirely
  let h = html
    .replace(/<style[^>]*>[\s\S]*?<\/style>/gi, '')
    .replace(/<script[^>]*>[\s\S]*?<\/script>/gi, '')

  // Normalise self-closing <br>
  h = h.replace(/<br\s*\/?>/gi, '\n')

  const blocks = []

  // Split on block-level open/close tags to get segments
  const blockTagPattern =
    /<(\/?)(?:p|h[1-6]|ul|ol|li|div|blockquote|figure|figcaption)(?:[^>]*)>/gi

  const parts = h.split(blockTagPattern)
  // parts alternates: text, tagName (if delimiter was opening/closing), text …
  // We collect runs of inline content and flush them as blocks when we hit a
  // block tag. A simpler approach is to just scan tag by tag.

  // Easier: replace block tags with a sentinel, then process each segment
  const BLOCK_OPEN  = h.replace(
    /<(h[1-6]|p|li|blockquote)([^>]*)>([\s\S]*?)<\/\1>/gi,
    (_, tag, attrs, inner) => `\x00${tag}\x00${inner}\x00END\x00`
  )

  // Walk through all block-tagged segments in the original HTML
  const blockRe =
    /<(h[1-6]|p|li|blockquote)(?:[^>]*)>([\s\S]*?)<\/\1>/gi
  let match
  while ((match = blockRe.exec(h)) !== null) {
    const tag   = match[1].toLowerCase()
    const inner = match[2]

    const style =
      tag === 'h1' ? 'h1' :
      tag === 'h2' ? 'h2' :
      tag === 'h3' ? 'h3' :
      tag === 'h4' ? 'h4' :
      tag === 'blockquote' ? 'blockquote' : 'normal'

    const { children, markDefs } = parseInline(inner)
    if (children.length === 0) continue
    const block = { _type: 'block', _key: key(), style, markDefs, children }

    // li inside ul → listItem bullet; li inside ol → listItem number
    // We'll default to bullet since we don't easily track parent context here
    if (tag === 'li') {
      // Look back a bit to see if we're inside an <ol>
      const before = h.slice(Math.max(0, match.index - 200), match.index)
      const inOl   = /<ol[^>]*>\s*$/.test(before.replace(/<li[^>]*>[\s\S]*?<\/li>/gi, ''))
      block.listItem = inOl ? 'number' : 'bullet'
      block.level    = 1
      delete block.style
    }

    blocks.push(block)
  }

  return blocks
}

/**
 * Parse inline HTML into Portable Text `children` spans + `markDefs`.
 * Handles: strong/b, em/i, a[href], and strips all other tags.
 */
function parseInline(html) {
  const markDefs  = []
  const children  = []

  // Replace <a href="…">…</a> with a span that carries a link mark
  const withLinks = html.replace(
    /<a(?:[^>]*)\shref="([^"]*)"[^>]*>([\s\S]*?)<\/a>/gi,
    (_, href, inner) => {
      const k = key()
      markDefs.push({ _key: k, _type: 'link', href })
      const text = inner.replace(/<[^>]+>/g, '')
      return `\x01link:${k}\x01${text}\x02`
    }
  )

  // Tokenise the remaining inline marks
  const tokenRe = /\x01link:([^\x01]+)\x01([\s\S]*?)\x02|<(\/?)(?:strong|b|em|i)[^>]*>|([^<\x01]+)|<[^>]+>/gi
  const activeMarks = []
  let tok
  const tokenStr = withLinks

  // Simple pass: collect text runs and toggle strong/em
  const run = tokenStr.replace(/<(strong|b)(?:[^>]*)>|<\/(strong|b)>/gi, '\x01STRONG\x01')
                      .replace(/<(em|i)(?:[^>]*)>|<\/(em|i)>/gi, '\x01EM\x01')
                      .replace(/<[^>]+>/g, '') // strip remaining tags

  // Now split on sentinels
  const segments = run.split(/(\x01(?:STRONG|EM|link:[^\x01]+)\x01[\s\S]*?\x02|\x01(?:STRONG|EM)\x01)/g)

  let strongOn = false
  let emOn     = false

  for (const seg of run.split('\x01')) {
    if (seg === 'STRONG') { strongOn = !strongOn; continue }
    if (seg === 'EM')     { emOn     = !emOn;     continue }

    const linkMatch = seg.match(/^link:([^\x01]+)\x01([\s\S]*)$/)
    if (linkMatch) {
      const [, linkKey, text] = linkMatch
      const decoded = decodeEntities(text.replace(/\n/g, ' '))
      if (decoded) {
        const marks = ['link_' + linkKey]
        if (strongOn) marks.unshift('strong')
        if (emOn)     marks.unshift('em')
        // fix markDef key reference
        const def = markDefs.find(d => d._key === linkKey)
        if (def) {
          children.push({ _type: 'span', _key: key(), text: decoded, marks: [linkKey] })
        }
      }
      continue
    }

    const text = decodeEntities(seg.replace(/\n/g, ' '))
    if (!text.trim()) continue
    const marks = []
    if (strongOn) marks.push('strong')
    if (emOn)     marks.push('em')
    children.push({ _type: 'span', _key: key(), text, marks })
  }

  return { children, markDefs }
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

function slugify(str) {
  return str.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
}

async function upsert(doc) {
  return client.createOrReplace(doc)
}

// ─── Services ────────────────────────────────────────────────────────────────

async function migrateServices() {
  const file    = path.join(DATA_DIR, 'ENC Agency - Services - 67eadec640dec6972577a74d.csv')
  const records = csvToObjects(file).filter(r => r['Archived'] !== 'true' && r['Name'])

  console.log(`\nServices (${records.length})`)
  let order = 1
  for (const r of records) {
    await upsert({
      _type: 'service',
      _id:   `service-${r['Slug'] || slugify(r['Name'])}`,
      order: order++,
      name:  r['Name'],
    })
    console.log(`  ✓ ${r['Name']}`)
  }
}

// ─── Work Projects ───────────────────────────────────────────────────────────

async function migrateProjects() {
  const file    = path.join(DATA_DIR, 'ENC Agency - Projects - 67eade8bbae3186ffe1765c4.csv')
  const records = csvToObjects(file).filter(r => r['Archived'] !== 'true' && r['Name'])

  console.log(`\nWork Projects (${records.length})`)
  let order = 1
  for (const r of records) {
    const services = r['Services Provided']
      ? r['Services Provided'].split(';').map(s => s.trim()).filter(Boolean)
      : []

    const description = r['Project Summary'] ? htmlToBlocks(r['Project Summary']) : []

    await upsert({
      _type:       'workProject',
      _id:         `project-${r['Slug'] || slugify(r['Name'])}`,
      title:       r['Name'],
      slug:        { _type: 'slug', current: r['Slug'] || slugify(r['Name']) },
      order:       order++,
      category:    r['Industry'] || '',
      tagline:     r['Project Subtitle'] || '',
      services,
      ...(description.length > 0 && { description }),
    })
    console.log(`  ✓ ${r['Name']}`)
  }
}

// ─── Blog Posts ──────────────────────────────────────────────────────────────

async function migrateBlogPosts() {
  const file    = path.join(DATA_DIR, 'ENC Agency - ENCsiders - 67f029bda73e4a2afbfd936c.csv')
  const records = csvToObjects(file).filter(r => r['Archived'] !== 'true' && r['Name'])

  console.log(`\nBlog Posts (${records.length})`)
  for (const r of records) {
    const title = r['Name'].trim()
    const slug  = r['Slug'].trim()

    const rawDate    = r['Posted On'] || r['Published On']
    const publishedAt = rawDate ? new Date(rawDate).toISOString() : new Date().toISOString()

    const body = r['Blog Post'] ? htmlToBlocks(r['Blog Post']) : []

    await upsert({
      _type:       'blogPost',
      _id:         `blogpost-${slug}`,
      title,
      slug:        { _type: 'slug', current: slug },
      publishedAt,
      ...(body.length > 0 && { body }),
    })
    console.log(`  ✓ ${title}`)
  }
}

// ─── Main ────────────────────────────────────────────────────────────────────

async function main() {
  console.log('Webflow → Sanity migration')
  console.log('Project: l8j9n00g  Dataset: production\n')

  await migrateServices()
  await migrateProjects()
  await migrateBlogPosts()

  console.log('\n✓ Migration complete.')
}

main().catch(err => { console.error(err); process.exit(1) })
