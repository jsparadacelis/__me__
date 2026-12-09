import Header from '../components/header'
import ExtLink from '../components/ext-link'

import sharedStyles from '../styles/shared.module.css'
import projectStyles from '../styles/projects.module.css'

type Screenshot = { src: string; alt: string; caption: string }

type Project = {
  name: string
  emoji: string
  link?: string
  summary: string
  features: string[]
  tools: string
  note?: string
  screenshots: Screenshot[]
}

const projects: Project[] = [
  {
    name: 'parcerolegal.co',
    emoji: '⚖️',
    link: 'https://www.parcerolegal.co',
    summary:
      'Free Colombian legal search engine. You ask a question in plain Spanish and get an AI-generated answer that cites the real fragments of legislation it comes from (RAG). If the question falls outside the corpus, it says so instead of making something up.',
    features: [
      'Corpus of ~16K chunks: the Constitution, 25 key Constitutional Court rulings, the Penal Code, the Labour Code and the full Civil Code, scraped and processed by an offline data pipeline.',
      'Answers with numbered citations to their sources, and sanitization of citations to drop any reference the model hallucinates.',
      'Shareable answers through public links, and every query stored with its sources.',
      'FastAPI backend with a four-layer DDD architecture, a deep health check of every dependency and CI for backend, data pipeline and frontend.',
    ],
    tools:
      'Python · FastAPI · Qdrant · Jina embeddings · Groq · Supabase · Next.js · Vercel · Railway',
    screenshots: [
      {
        src: '/projects/parcerolegal-home.webp',
        alt: 'parcerolegal.co home page with the question box',
        caption: 'Ask in plain Spanish: answers cite the law they come from.',
      },
    ],
  },
  {
    name: "Joe's",
    emoji: '📐',
    summary:
      'Web platform for an architecture studio in Spain to manage every project as a sequence of phases, from opportunity to closure. Each phase ends with its exit deliverable, and only the person with authority in that phase can promote the project to the next one.',
    features: [
      'Portfolio dashboard with a calculated traffic light, projects at risk, upcoming milestones and blockers.',
      'Plan and timing per phase: weeks planned versus active weeks, where pauses stop the active clock but not the calendar.',
      'Opportunity scoring across 7 weighted criteria with a recommendation threshold; the decision always stays with a person.',
      '3D terrain relief and technical data pulled server-side from the Spanish cadastre and elevation models, with caching and a manual fallback.',
      'Every state transition is written to an audit log; multi-studio from day one with PostgreSQL row-level security.',
    ],
    tools:
      'Python · FastAPI · PostgreSQL · Supabase · Cloud Run · Next.js · React · Tailwind CSS · Claude API',
    note: 'Private app. Screenshots use the fictitious demo studio.',
    screenshots: [
      {
        src: '/projects/joes-portfolio.webp',
        alt: "Joe's portfolio dashboard with project status, traffic light and next milestone",
        caption: 'Portfolio: status, traffic light and next milestone of every project.',
      },
      {
        src: '/projects/joes-plan-and-timing.webp',
        alt: "Joe's plan and timing view with weeks used per phase",
        caption: 'Plan and timing: active weeks against the plan, phase by phase.',
      },
      {
        src: '/projects/joes-scoring.webp',
        alt: "Joe's opportunity scoring form with seven criteria and a score out of 100",
        caption: 'Opportunity scoring: 7 criteria, a score out of 100 and a recommendation.',
      },
    ],
  },
]

export default function Projects() {
  return (
    <>
      <Header titlePre="Projects" />
      <div className={sharedStyles.layout}>
        <h1 style={{ marginTop: 0 }}>Projects</h1>
      </div>

      <div className={`${sharedStyles.layout} ${projectStyles.list}`}>
        {projects.map((project) => (
          <section className={projectStyles.project} key={project.name}>
            <h2>
              {project.emoji}{' '}
              {project.link ? (
                <ExtLink href={project.link}>{project.name}</ExtLink>
              ) : (
                project.name
              )}
            </h2>
            <p>{project.summary}</p>
            <p>⚒️ {project.tools}</p>
            <ul>
              {project.features.map((feature) => (
                <li key={feature}>
                  <p>{feature}</p>
                </li>
              ))}
            </ul>
            <div className={projectStyles.gallery}>
              {project.screenshots.map((shot) => (
                <figure key={shot.src}>
                  <a href={shot.src} target="_blank" rel="noopener noreferrer">
                    <img src={shot.src} alt={shot.alt} loading="lazy" />
                  </a>
                  <figcaption>{shot.caption}</figcaption>
                </figure>
              ))}
            </div>
            {project.note && (
              <p className={projectStyles.note}>{project.note}</p>
            )}
          </section>
        ))}
      </div>
    </>
  )
}
