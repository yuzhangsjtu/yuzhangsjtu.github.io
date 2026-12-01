// All papers live here. Entries without `project` appear on /research,
// grouped by `status` (newest first). Entries with `project` appear only on
// that project's page instead — e.g. 'vibe-research' for AI-assisted,
// non-peer-reviewed work.
export type PublicationStatus =
  | 'published'
  | 'working'
  | 'preprint'
  | 'in_progress'

export interface Publication {
  title: string
  /** In citation order. Names listed in `selfNames` below are bolded. */
  authors: string[]
  year: number
  status: PublicationStatus
  /** Slug of a project in src/content/projects; keeps it off /research. */
  project?: string
  /** Journal / conference / series, e.g. "Policy Sciences". */
  venue?: string
  /** Extra venue detail, e.g. "56(3): 1–25". */
  venueDetail?: string
  abstract?: string
  /** Shown as small links after the citation, in this order. */
  links?: {
    pdf?: string
    /** Preprint server page (SocArXiv, arXiv, SSRN …). */
    preprint?: string
    doi?: string
    code?: string
    data?: string
    slides?: string
    /** Path of a blog post about the paper, e.g. "/posts/reading/xxx". */
    post?: string
  }
  /** Free-form note, e.g. "with equal contribution" or "R&R at …". */
  note?: string
}

// Author spellings to bold — add your Chinese name here for Chinese papers.
export const selfNames = ['Yu Zhang', 'Zhang Yu']

export const publications: Publication[] = [
  {
    title:
      'Task Verifiability and the Labor Market Impact of Artificial Intelligence',
    authors: ['Yu Zhang'],
    year: 2026,
    status: 'preprint',
    project: 'vibe-research',
    venue: 'SocArXiv',
    abstract:
      'Generative artificial intelligence has sharply compressed the cost of producing text, code, and analytical drafts. Yet prevailing measures of technological exposure examine which work tasks models can reach, neglecting how output verification and institutional accountability constrain workplace automation. We argue that the boundary of AI substitution is governed by task verifiability: the ease with which output quality can be evaluated and audited in production. Low-cost verification supplies reliable reward signals for rapid model iteration on the supply side and allows organizations to delegate autonomous execution within clear liability boundaries on the demand side. Using task statements across the U.S. O*NET database, we construct a five-dimensional Task Verifiability Index (TVI) and combine it with tool-augmented LLM exposure and national employment and wage records. Across occupations, task verifiability correlates negatively with technological exposure: roughly four-fifths of exposed annual wages reside in low-verifiability occupations where AI predominantly complements human judgment. Within the same occupation, however, higher task verifiability substantially raises the probability that an exposed task undergoes substantive automation. Unbundling highly verifiable execution tasks from broader professional roles accounts for the coexistence of entry-level hiring contractions and persistent returns to senior expertise.',
    links: {
      preprint: 'https://osf.io/preprints/socarxiv/3jwvu_v1',
      doi: 'https://doi.org/10.31235/osf.io/3jwvu_v1',
    },
  },
  // Example:
  // {
  //   title: 'Paper title',
  //   authors: ['Yu Zhang', 'Coauthor Name'],
  //   year: 2025,
  //   status: 'published',
  //   venue: 'Policy Sciences',
  //   links: { doi: 'https://doi.org/…', pdf: '/papers/xxx.pdf' },
  // },
]
