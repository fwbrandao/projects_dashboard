export interface Publication {
  /** Title as published. */
  title: string
  /** BCP 47 tag of the title's language, when it differs from the site's English. */
  titleLang?: string
  /** English gloss of a non-English title. */
  gloss?: string
  byline: string
  outlet: string
  /** Section of the outlet, e.g. "Geral". */
  section?: string
  /** Display date in English. */
  date: string
  /** ISO date (YYYY-MM-DD) for the <time> element. */
  isoDate: string
  /** Short one-line description written for this site; never a quote from the article. */
  description: string
  url: string
}

/** Newest first. Add new entries at the top. */
export const publications: Publication[] = [
  {
    title: 'A IA escreve o código; a responsabilidade continua sendo nossa',
    titleLang: 'pt-BR',
    gloss: 'AI writes the code; the responsibility remains ours',
    byline: 'Fernando Brandão',
    outlet: 'Folha de Londrina',
    section: 'Geral',
    date: '4 Dec 2026',
    isoDate: '2026-12-04',
    description:
      'Opinion column on building software with AI, and why the engineer still answers for what ships.',
    url: 'https://www.folhadelondrina.com.br/geral/a-ia-escreve-o-codigo-a-responsabilidade-continua-sendo-nossa-3330027e.html',
  },
]
