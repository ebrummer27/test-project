/**
 * Seeds the 5 Method Phase documents into Sanity.
 * Content sourced from encagency.com/the-enc-method
 *
 * Run: node scripts/seed-method-phases.mjs
 */

import fs   from 'fs'
import path from 'path'
import os   from 'os'
import { createRequire } from 'module'
import { fileURLToPath } from 'url'

const require = createRequire(import.meta.url)
const { createClient } = require('@sanity/client')

function getToken() {
  if (process.env.SANITY_API_TOKEN) return process.env.SANITY_API_TOKEN
  try {
    const cfg = JSON.parse(fs.readFileSync(path.join(os.homedir(), '.config/sanity/config.json'), 'utf8'))
    if (cfg.authToken) return cfg.authToken
  } catch {}
  console.error('No auth token found. Run `npx sanity login` or set SANITY_API_TOKEN.')
  process.exit(1)
}

const client = createClient({
  projectId: 'l8j9n00g',
  dataset:   'production',
  apiVersion: '2024-01-01',
  token:     getToken(),
  useCdn:    false,
})

// ─── Helper: build a block/span ──────────────────────────────────────────────

let _k = 0
const k = () => `k${(++_k).toString(36)}`

function para(...texts) {
  return {
    _type: 'block', _key: k(), style: 'normal', markDefs: [],
    children: texts.map(t =>
      typeof t === 'string'
        ? { _type: 'span', _key: k(), text: t, marks: [] }
        : t
    ),
  }
}

function bullet(text) {
  return {
    _type: 'block', _key: k(), style: 'normal',
    listItem: 'bullet', level: 1, markDefs: [],
    children: [{ _type: 'span', _key: k(), text, marks: [] }],
  }
}

// ─── Phase data ───────────────────────────────────────────────────────────────

const phases = [
  {
    _id:   'method-phase-01',
    _type: 'methodPhase',
    order: 1,
    number: '01',
    title: 'Strategy',
    headline: 'This is where decisions get easier and mistakes get cheaper.',
    body: [
      para('We start beneath the surface. Before we touch design, before we talk visuals, before we build anything—we establish clarity. This phase defines the strategic core of the brand:'),
      bullet('Who the brand is for'),
      bullet('What it stands for'),
      bullet('Where it leads and how it differentiates'),
      bullet('What deserves emphasis and what doesn\'t'),
      para('This is where positioning sharpens, messaging aligns, and direction becomes unmistakable. When strategy and messaging are locked: design has direction, content has purpose and launches have momentum.'),
      para('Without this phase, brands often end up rebuilding in 3–6 months. Not because they didn\'t like the visuals, but because they never knew what they were trying to say.'),
    ],
    deliverables: [
      'Brand strategy',
      'Naming',
      'Positioning & differentiation',
      'Messaging & narrative',
      'Audience clarity',
      'Go-to-market thinking',
    ],
  },
  {
    _id:   'method-phase-02',
    _type: 'methodPhase',
    order: 2,
    number: '02',
    title: 'Identity',
    headline: 'Now we give it a face and a voice.',
    body: [
      para('Once the foundation is set, we translate strategy into a visual language that aligns. This is where tone, texture, color, typography, and feeling come together — not based on trends, but on intention.'),
      para('Nothing here is arbitrary. Every choice traces back to: your positioning, your audience and your long-term goals. The result is a brand identity that\'s both expressive and practical; designed to be used, scaled, and recognized.'),
      para('Consistency builds trust, and trust builds brands. A strong identity isn\'t just beautiful, it\'s usable. It works across platforms, grows with you, and gives your brand a recognizable presence in the world.'),
    ],
    deliverables: [
      'Primary logo',
      'Secondary logo',
      'Brand mark',
      'Color palette',
      'Typekit',
      'Brand system + usage guidance',
      'Brand elements *a la carte',
    ],
  },
  {
    _id:   'method-phase-03',
    _type: 'methodPhase',
    order: 3,
    number: '03',
    title: 'Digital',
    headline: 'Your brand, translated into the real world.',
    body: [
      para('This is where everything becomes tangible. We don\'t design websites as brochures. We design them as business tools.'),
      para('Messaging comes first, then layout, then design — so your site guides visitors intuitively, tells the right story in the right order, and converts effortlessly.'),
      para('This phase also creates alignment for what comes next. By defining page structure, content hierarchy, and user flow, we gain clarity on how the brand needs to show up visually.'),
      para('Your digital presence becomes the blueprint for your visual content.'),
    ],
    deliverables: [
      'Website',
      'UX + Flow',
      'Copy + design working together',
    ],
  },
  {
    _id:   'method-phase-04',
    _type: 'methodPhase',
    order: 4,
    number: '04',
    title: 'Campaign',
    headline: 'This is where it gets real.',
    body: [
      para('With a clear brand, a defined voice, and a digital home in place, we bring the brand into the world visually.'),
      para('Every campaign is built with purpose. Each image has a role, each asset has a destination and each creative choice supports the broader system. From storyboarding to on-set creative direction, everything is designed to work together across website, social, and launch touchpoints.'),
      para('This is how brands enter the market with confidence, cohesion, and presence.'),
    ],
    deliverables: [
      'Campaign concepting & storyboarding',
      'Location, model & wardrobe direction',
      'On-set creative direction',
      'Visual assets built to support website, social, and launch needs',
    ],
  },
  {
    _id:   'method-phase-05',
    _type: 'methodPhase',
    order: 5,
    number: '05',
    title: 'Social',
    headline: 'Brands are built through movement.',
    body: [
      para('This phase supports rollout, consistency, and presence — helping brands show up with clarity and momentum beyond launch.'),
      para('A confident, aligned brand presence in the market.'),
    ],
    deliverables: [
      'Launch strategy',
      'Content direction',
      'Custom social and rollout assets',
    ],
  },
]

// ─── Run ──────────────────────────────────────────────────────────────────────

async function main() {
  console.log('Seeding Method Phases...\n')
  for (const phase of phases) {
    await client.createOrReplace(phase)
    console.log(`  ✓ ${phase.number} ${phase.title}`)
  }
  console.log('\n✓ Done.')
}

main().catch(err => { console.error(err); process.exit(1) })
