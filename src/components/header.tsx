import Link from 'next/link'
import Head from 'next/head'
import { useRouter } from 'next/router'
import styles from '../styles/header.module.css'

const SITE = 'https://www.paradacelis.com'
const DEFAULT_DESCRIPTION =
  'Backend engineer from Bogotá living in Valencia. I work at Mercadona Tech and build parcerolegal, a free search engine for Colombian law.'

// Add { label: 'Blog', page: '/blog' } when there is a post to show
const navItems = [
  { label: 'Experience', page: '/about' },
  { label: 'Projects', page: '/projects' },
]

const Header = ({ titlePre = '', description = DEFAULT_DESCRIPTION }) => {
  const { pathname, asPath } = useRouter()
  const title = titlePre
    ? `${titlePre} – Sebastián Parada`
    : 'Sebastián Parada, backend engineer in Valencia'
  const path = asPath.split(/[?#]/)[0]
  const url = `${SITE}${path === '/' ? '' : path}`

  return (
    <header className={styles.header}>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} key="description" />
        <link rel="canonical" href={url} key="canonical" />
        <meta property="og:type" content="website" key="og:type" />
        <meta property="og:title" content={title} key="og:title" />
        <meta
          property="og:description"
          content={description}
          key="og:description"
        />
        <meta property="og:url" content={url} key="og:url" />
        <meta property="og:image" content={`${SITE}/me.jpg`} key="og:image" />
        <meta name="twitter:card" content="summary" key="twitter:card" />
      </Head>
      <Link href="/" className={styles.name}>
        Sebastián Parada
      </Link>
      <nav>
        {navItems.map(({ label, page }) => (
          <Link
            key={page}
            href={page}
            aria-current={pathname === page ? 'page' : undefined}
          >
            {label}
          </Link>
        ))}
      </nav>
    </header>
  )
}

export default Header
