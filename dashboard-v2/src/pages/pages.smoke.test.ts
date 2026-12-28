import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { describe, it } from 'node:test'
import { fileURLToPath } from 'node:url'

const dir = dirname(fileURLToPath(import.meta.url))

describe('page copy smoke', () => {
  it('home work region has an h2 for heading order', () => {
    const src = readFileSync(join(dir, 'Home.tsx'), 'utf8')
    assert.match(src, /<h2 className="sr-only">Work<\/h2>/)
  })

  it('project detail can render an architecture panel', () => {
    const src = readFileSync(join(dir, 'ProjectDetail.tsx'), 'utf8')
    assert.match(src, /architecturePanels/)
    assert.match(src, /id="architecture"/)
  })

  it('about renders identity, experience, portrait size, and hidden CTA icons', () => {
    const src = readFileSync(join(dir, 'About.tsx'), 'utf8')
    assert.match(src, /\{profile\.name\}/)
    assert.match(src, />Experience</)
    assert.match(src, /fwbPortrait\.jpg/)
    assert.match(src, /width=\{1200\}/)
    assert.match(src, /height=\{1600\}/)
    assert.match(src, /aria-hidden/)
    assert.doesNotMatch(src, /fwbAvatar/)
  })

  it('about lists publications under the bio, linked with noopener', () => {
    const about = readFileSync(join(dir, 'About.tsx'), 'utf8')
    assert.match(about, /import \{ publications \} from '\.\.\/data\/publications'/)
    assert.match(about, />Publications</)
    assert.match(about, /rel="noopener noreferrer"/)
    assert.ok(about.indexOf('profile.summary.map') < about.indexOf('>Publications<'))
    assert.ok(about.indexOf('>Publications<') < about.indexOf('>Experience<'))
    const data = readFileSync(join(dir, '../data/publications.ts'), 'utf8')
    assert.match(data, /title: 'A IA escreve o código; a responsabilidade continua sendo nossa'/)
    assert.match(data, /gloss: 'AI writes the code; the responsibility remains ours'/)
    assert.match(data, /outlet: 'Folha de Londrina'/)
    assert.match(data, /isoDate: '2026-12-04'/)
    assert.match(
      data,
      /url: 'https:\/\/www\.folhadelondrina\.com\.br\/geral\/a-ia-escreve-o-codigo-a-responsabilidade-continua-sendo-nossa-3330027e\.html'/,
    )
    assert.doesNotMatch(data, /O que não muda/)
  })

  it('space RAG architecture lists ask() and the eight gates', () => {
    const src = readFileSync(join(dir, '../demos/SpaceRagArchitecture.tsx'), 'utf8')
    assert.match(src, /Chatbot\.ask/)
    assert.match(src, /route_query/)
    assert.match(src, /inject_context/)
    assert.match(src, /Orchestrator/)
  })
})

describe('ConnectPro featured section and detail page', () => {
  const srcRoot = join(dir, '..')

  it('registers the /connectpro route above the catch-all', () => {
    const src = readFileSync(join(srcRoot, 'App.tsx'), 'utf8')
    assert.match(src, /path="\/connectpro"/)
    assert.ok(src.indexOf('path="/connectpro"') < src.indexOf('path="*"'))
    assert.doesNotMatch(src, /path="\/connectpro\/"/)
  })

  it('renders ConnectProFeatured on the landing home only', () => {
    const src = readFileSync(join(dir, 'Home.tsx'), 'utf8')
    assert.match(src, /ConnectProFeatured/)
    assert.match(src, /isLanding/)
    assert.match(src, /\{isLanding && <ConnectProFeatured \/>\}/)
    assert.ok(src.indexOf('<Hero />') < src.indexOf('<ConnectProFeatured />'))
    assert.ok(src.indexOf('<ConnectProFeatured />') < src.indexOf('id="work"'))
  })

  it('keeps the featured panel copy, internal route, and live-app link', () => {
    const featured = readFileSync(join(srcRoot, 'components/ConnectProFeatured.tsx'), 'utf8')
    const badge = readFileSync(join(srcRoot, 'components/LiveBadge.tsx'), 'utf8')
    const data = readFileSync(join(srcRoot, 'data/connectpro.ts'), 'utf8')
    const featuredCopy = `${featured}\n${badge}\n${data}`
    assert.match(featuredCopy, /Live in Production/)
    assert.match(featured, /Explore ConnectPro/)
    assert.match(featured, /to="\/connectpro"/)
    assert.match(featuredCopy, /https:\/\/appconnectpro\.app\/home/)
    assert.match(featuredCopy, /rel="noopener noreferrer"/)
    assert.match(featuredCopy, /spare time with AI agents/)
    assert.doesNotMatch(featured, /to="\/connectpro\/"/)
  })

  it('gives the detail page a breadcrumb, screens section, and live-app link', () => {
    const src = readFileSync(join(dir, 'ConnectProPage.tsx'), 'utf8')
    const data = readFileSync(join(srcRoot, 'data/connectpro.ts'), 'utf8')
    assert.match(src, /aria-label="Breadcrumb"/)
    assert.match(src, /id="screens"/)
    assert.match(`${src}\n${data}`, /https:\/\/appconnectpro\.app\/home/)
    assert.match(src, /rel="noopener noreferrer"/)
    assert.doesNotMatch(src, /View source/)
  })

  it('does not name third-party vendors or import qa visuals', () => {
    const files = [
      join(srcRoot, 'data/connectpro.ts'),
      join(srcRoot, 'components/ConnectProFeatured.tsx'),
      join(srcRoot, 'components/LiveBadge.tsx'),
      join(srcRoot, 'components/ScreenshotFigure.tsx'),
      join(dir, 'ConnectProPage.tsx'),
    ]
    for (const file of files) {
      const src = readFileSync(file, 'utf8')
      assert.doesNotMatch(src, /\b(Meta|Stripe|Asaas)\b/)
      assert.doesNotMatch(src, /visuals\/qa/)
    }
  })

  it('gives every gallery image a non-empty alt and caption', () => {
    const data = readFileSync(join(srcRoot, 'data/connectpro.ts'), 'utf8')
    const alts = [...data.matchAll(/alt:\s*'([^']*)'/g)].map((m) => m[1])
    const captions = [...data.matchAll(/caption:\s*'([^']*)'/g)].map((m) => m[1])
    assert.ok(alts.length >= 3)
    assert.equal(alts.length, captions.length)
    for (const alt of alts) assert.ok(alt.trim().length > 0)
    for (const caption of captions) assert.ok(caption.trim().length > 0)
    assert.match(data, /from '\.\.\/assets\/connectpro\/pipeline\.png'/)
    assert.match(data, /from '\.\.\/assets\/connectpro\/queue\.png'/)
    assert.match(data, /from '\.\.\/assets\/connectpro\/inbox-ai-assistant\.png'/)
  })

  it('opens the screenshot lightbox with showModal and a labelled close button', () => {
    const src = readFileSync(join(srcRoot, 'components/ScreenshotFigure.tsx'), 'utf8')
    assert.match(src, /showModal\(/)
    assert.doesNotMatch(src, /<dialog[^>]*\sopen/)
    assert.match(src, /aria-label="Close image"/)
    assert.match(src, /event\.target === event\.currentTarget|event\.target === dialog/)
  })

  it('shows the official ConnectPro logo as decorative beside both ConnectPro headings', () => {
    const data = readFileSync(join(srcRoot, 'data/connectpro.ts'), 'utf8')
    const featured = readFileSync(join(srcRoot, 'components/ConnectProFeatured.tsx'), 'utf8')
    const page = readFileSync(join(dir, 'ConnectProPage.tsx'), 'utf8')
    assert.match(data, /import connectproLogo from '\.\.\/assets\/connectpro\/connectpro-logo\.svg'/)
    for (const src of [featured, page]) {
      assert.match(src, /src=\{connectproLogo\}/)
      assert.match(src, /alt=""/)
      assert.match(src, /aria-hidden="true"/)
      assert.match(src, /width=\{40\}/)
      assert.match(src, /height=\{40\}/)
      assert.doesNotMatch(src, /alt="ConnectPro"/)
    }
    assert.ok(featured.indexOf('src={connectproLogo}') < featured.indexOf('id="connectpro-featured-title"'))
    assert.ok(page.indexOf('src={connectproLogo}') < page.indexOf('{detail.title}'))
  })
})
