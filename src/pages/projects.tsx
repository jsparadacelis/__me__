import Header from '../components/header'
import Footer from '../components/footer'
import ExtLink from '../components/ext-link'
import { projects } from '../data/projects'
import sharedStyles from '../styles/shared.module.css'
import styles from '../styles/projects.module.css'

export default function Projects() {
  return (
    <>
      <Header
        titlePre="Projects"
        description="parcerolegal, a free search engine for Colombian law, and Joe's, a project tool for an architecture studio."
      />
      <main className={sharedStyles.layout}>
        <h1>Projects</h1>
        {projects.map((project) => (
          <section className={styles.project} key={project.id} id={project.id}>
            <h2>{project.name}</h2>
            <p>{project.summary}</p>
            {project.link && (
              <p className={styles.links}>
                <ExtLink href={project.link}>Try it</ExtLink>
                {project.repo && <ExtLink href={project.repo}>Code</ExtLink>}
              </p>
            )}
            <ul>
              {project.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
            <p className={styles.note}>Made with {project.tools}.</p>
            {project.screenshots.map((shot) => (
              <figure key={shot.src}>
                <a href={shot.src} target="_blank" rel="noopener noreferrer">
                  <img
                    src={shot.src}
                    width={shot.width}
                    height={shot.height}
                    alt={shot.alt}
                    loading="lazy"
                  />
                </a>
                <figcaption>{shot.caption}</figcaption>
              </figure>
            ))}
            {project.note && <p className={styles.note}>{project.note}</p>}
          </section>
        ))}
      </main>
      <Footer />
    </>
  )
}
