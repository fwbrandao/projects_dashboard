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
    assert.match(src, /height=\{1060\}/)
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
