import Header from '../components/header'
import Footer from '../components/footer'
import { jobs } from '../data/jobs'
import sharedStyles from '../styles/shared.module.css'
import styles from '../styles/about.module.css'

export default function About() {
  return (
    <>
      <Header
        titlePre="Experience"
        description="Where Sebastián Parada has worked since 2019: Mercadona Tech, Bold, SmartHop, Galileo and Liftit."
      />
      <main className={sharedStyles.layout}>
        <h1>Experience</h1>
        {jobs.map((job) => (
          <section className={styles.job} key={job.company}>
            <h2>{job.company}</h2>
            <p className={styles.meta}>
              {job.role}, {job.dates}
              {job.place && `. ${job.place}`}
            </p>
            <p>{job.description}</p>
            <ul>
              {job.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <p className={styles.meta}>{job.tools}</p>
          </section>
        ))}
      </main>
      <Footer />
    </>
  )
}
