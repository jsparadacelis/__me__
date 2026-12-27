import Link from 'next/link'
import Header from '../components/header'
import Footer from '../components/footer'
import ExtLink from '../components/ext-link'
import { jobs } from '../data/jobs'
import { projects } from '../data/projects'
import sharedStyles from '../styles/shared.module.css'
import styles from '../styles/home.module.css'

export default function Index() {
  return (
    <>
      <Header />
      <main className={sharedStyles.layout}>
        <section className={styles.intro}>
          <img src="/me.jpg" width="132" height="132" alt="Sebastián Parada" />
          <div>
            <h1>
              I'm Sebastián, a backend engineer from Bogotá living in Valencia.
            </h1>
            <p>
              I work at Mercadona Tech, where two colleagues and I built the
              Bizum payments that now handle around 3K orders a day. Before that
              I worked on credit, trucking and deliveries, mostly in Python.
            </p>
          </div>
        </section>

        <section>
          <h2>Things I've built</h2>
          {projects.map((project) => (
            <article className={styles.project} key={project.id}>
              <Link
                href={`/projects#${project.id}`}
                tabIndex={-1}
                aria-hidden="true"
              >
                <img
                  src={project.screenshots[0].src}
                  width={project.screenshots[0].width}
                  height={project.screenshots[0].height}
                  alt=""
                />
              </Link>
              <div>
                <h3>
                  <Link href={`/projects#${project.id}`}>{project.name}</Link>
                </h3>
                <p>{project.short}</p>
                {project.link && (
                  <p>
                    <ExtLink href={project.link}>Try it</ExtLink>
                  </p>
                )}
              </div>
            </article>
          ))}
        </section>

        <section>
          <h2>Where I've worked</h2>
          <dl className={styles.jobs}>
            {jobs.map((job) => (
              <div key={job.company}>
                <dt>{job.years}</dt>
                <dd>
                  <strong>{job.company}</strong>
                  <br />
                  {job.short}
                </dd>
              </div>
            ))}
          </dl>
          <p>
            <Link href="/about">What I did at each one</Link>
          </p>
        </section>
      </main>
      <Footer />
    </>
  )
}
