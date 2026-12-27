export type Screenshot = {
  src: string
  width: number
  height: number
  alt: string
  caption: string
}

export type Project = {
  id: string
  name: string
  link?: string
  repo?: string
  short: string
  summary: string
  features: string[]
  tools: string
  note?: string
  screenshots: Screenshot[]
}

export const projects: Project[] = [
  {
    id: 'parcerolegal',
    name: 'parcerolegal',
    link: 'https://www.parcerolegal.co',
    repo: 'https://github.com/jsparadacelis/parcerolegal',
    short:
      'A free search engine for Colombian law. You ask in plain Spanish and it answers citing the articles it used.',
    summary:
      "A free search engine for Colombian law. You ask in plain Spanish and it answers citing the articles it used. If the answer isn't in the texts it has, it tells you so.",
    features: [
      'It covers the Constitution, 25 key Constitutional Court rulings, the Penal Code, the Labour Code and the whole Civil Code.',
      'Answers have numbered citations. If the model makes one up, it gets dropped.',
      'Any answer can be shared with a public link.',
    ],
    tools: 'Python, FastAPI, Qdrant, Next.js',
    screenshots: [
      {
        src: '/projects/parcerolegal-home.webp',
        width: 1440,
        height: 600,
        alt: 'parcerolegal home page with the question box',
        caption: 'The home page.',
      },
    ],
  },
  {
    id: 'joes',
    name: "Joe's",
    short:
      'The tool an architecture studio in Spain uses to run its projects, from first contact to handover.',
    summary:
      'The tool an architecture studio in Spain uses to run its projects, from first contact to handover. Each phase ends with a deliverable, and only the person in charge of that phase can move the project forward.',
    features: [
      'It counts the weeks actually worked on each phase. When a project is paused, that clock stops but the calendar keeps going.',
      'New opportunities get a score out of 100 from seven criteria. Taking the job or not is still up to a person.',
      'It pulls plot data from the Spanish cadastre and draws the terrain in 3D.',
    ],
    tools: 'Python, FastAPI, PostgreSQL, Next.js',
    note: 'The app is private. The screenshots show a made-up studio.',
    screenshots: [
      {
        src: '/projects/joes-portfolio.webp',
        width: 1440,
        height: 900,
        alt: 'List of projects with their phase, status and next milestone',
        caption: 'All the projects, with status and next milestone.',
      },
      {
        src: '/projects/joes-plan-and-timing.webp',
        width: 1440,
        height: 900,
        alt: 'Weeks used per phase compared with the plan',
        caption: 'Weeks worked against the plan.',
      },
      {
        src: '/projects/joes-scoring.webp',
        width: 1440,
        height: 900,
        alt: 'Scoring form with seven criteria and a score out of 100',
        caption: 'Scoring an opportunity.',
      },
    ],
  },
]
