import ExtLink from './ext-link'
import styles from '../styles/footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <p>
        Write to me at{' '}
        <a href="mailto:parada.celis@gmail.com">parada.celis@gmail.com</a>. I'm
        also on{' '}
        <ExtLink href="https://www.linkedin.com/in/jsparadacelis/">
          LinkedIn
        </ExtLink>
        , <ExtLink href="https://github.com/jsparadacelis">GitHub</ExtLink>,{' '}
        <ExtLink href="https://twitter.com/jsparadacelis">Twitter</ExtLink> and{' '}
        <ExtLink href="https://leetcode.com/jsparadacelis/">LeetCode</ExtLink>.
      </p>
    </footer>
  )
}
