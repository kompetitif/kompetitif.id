import type {CSSProperties, ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {usePluginData} from '@docusaurus/useGlobalData';
import Heading from '@theme/Heading';
import Layout from '@theme/Layout';
import Communities from '@site/src/components/Communities';
import PostCard from '@site/src/components/PostCard';
import type {HomepageData} from '@site/src/plugins/homepage';
import styles from './index.module.css';

// Letters that stay on screen: they start out as "KomPetitif.Id" and then move to
// their place in the full name.
function Kept({
  from,
  red,
  children,
}: {
  from: string;
  red?: boolean;
  children: ReactNode;
}) {
  return (
    <span className={clsx(styles.kept, from, red && styles.red)}>
      {children}
    </span>
  );
}

// Letters that are typed in on the way, next to the letters they move along with.
function Typed({
  from,
  leftward,
  children,
}: {
  from: string;
  leftward?: boolean;
  children: string;
}) {
  return (
    <span
      className={clsx(styles.typed, from, leftward && styles.leftward)}
      style={{'--letters': children.length} as CSSProperties}>
      {children}
    </span>
  );
}

function Title() {
  return (
    <Heading
      as="h1"
      className={styles.heroTitle}
      aria-label="Komunitas Pemrograman Kompetitif Indonesia">
      <span className={styles.line}>
        <Kept from={styles.fromKom} red>
          Kom
        </Kept>
        <Typed from={styles.fromKom}>unitas</Typed>
      </span>{' '}
      <span className={styles.line}>
        <span className={styles.word}>
          <Kept from={styles.fromPe} red>
            Pe
          </Kept>
          <Typed from={styles.fromPe}>mrograman</Typed>
        </span>{' '}
        <span className={styles.word}>
          <Typed from={styles.fromTitif} leftward>
            Kompe
          </Typed>
          <Kept from={styles.fromTitif} red>
            titif
          </Kept>
        </span>
      </span>{' '}
      <span className={styles.line}>
        <Kept from={styles.fromI}>I</Kept>
        <Typed from={styles.fromI}>n</Typed>
        <Kept from={styles.fromD}>d</Kept>
        <Typed from={styles.fromD}>onesia</Typed>
      </span>
    </Heading>
  );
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
        <Title />
        <div className={styles.heroAside}>
          <p>
            Mendukung pemrograman kompetitif di Indonesia, lewat liga,
            komunitas, dan aplikasi.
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
        {posts.map((post, i) => (
          <PostCard key={post.permalink} post={post} index={i} />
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
        <Communities />
        <Posts posts={posts} />
      </main>
    </Layout>
  );
}
