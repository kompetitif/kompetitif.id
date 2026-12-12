import type {ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {usePluginData} from '@docusaurus/useGlobalData';
import Heading from '@theme/Heading';
import Layout from '@theme/Layout';
import type {HomepageData} from '@site/src/plugins/homepage';
import styles from './index.module.css';

const dateFormat = new Intl.DateTimeFormat('id-ID', {
  dateStyle: 'long',
  timeZone: 'Asia/Jakarta',
});

function Red({children}: {children: ReactNode}) {
  return <span className={styles.red}>{children}</span>;
}

function Hero() {
  return (
    <header className={clsx('panel', styles.hero)}>
      <img
        className={styles.map}
        src={useBaseUrl('/img/archipelago.svg')}
        width={1200}
        height={462}
        alt="Peta Indonesia yang tersusun dari keyboard, mouse, dan kabel, dengan 38 tombol merah sebagai ibu kota provinsi"
      />
      <div className={styles.heroContent}>
        <Heading as="h1" className={styles.heroTitle}>
          <Red>Kom</Red>unitas
          <br />
          <Red>Pe</Red>mrograman Kompe<Red>titif</Red>
          <br />
          Indonesia
        </Heading>
        <div className={styles.heroAside}>
          <p>
            Memajukan pemrograman kompetitif di Indonesia lewat liga dan
            komunitas.
          </p>
          <div className="actions">
            <Link className="button button--primary button--lg" to="/liga">
              Ikuti liga
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}

function Posts({posts}: HomepageData) {
  const cover = useBaseUrl('/img/archipelago.svg');
  return (
    <section className="section">
      <div className={styles.sectionHeader}>
        <Heading as="h2" className="section-title">
          Kabar terbaru
        </Heading>
        <p>
          <Link className="arrow-link" to="/blog">
            Semua tulisan
          </Link>
        </p>
      </div>
      <div className={styles.posts}>
        {posts.map((post) => (
          <article key={post.permalink} className={styles.post}>
            <div className={styles.cover}>
              <span
                className={styles.coverMap}
                style={{backgroundImage: `url(${cover})`}}
              />
              {post.tags[0] && <span>{post.tags[0]}</span>}
            </div>
            <Heading as="h3">
              <Link to={post.permalink}>{post.title}</Link>
            </Heading>
            <p>{post.description}</p>
            <footer>
              <time dateTime={post.date}>
                {dateFormat.format(new Date(post.date))}
              </time>
              {' · '}
              {post.authors.join(', ')}
            </footer>
          </article>
        ))}
      </div>
    </section>
  );
}

export default function Home(): ReactNode {
  const {siteConfig} = useDocusaurusContext();
  const {posts} = usePluginData('homepage') as HomepageData;
  return (
    <Layout description={siteConfig.tagline}>
      <Hero />
      <main>
        <Posts posts={posts} />
      </main>
    </Layout>
  );
}
