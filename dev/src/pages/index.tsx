import type {ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Heading from '@theme/Heading';
import Layout from '@theme/Layout';
import HeroIllustration from '@site/src/components/HeroIllustration';
import products from '@site/src/data/products';
import styles from './index.module.css';

function Hero() {
  return (
    <header className={clsx('panel', styles.hero)}>
      <div>
        <Heading as="h1" className={styles.heroTitle}>
          Open-source tools for competitive programming
        </Heading>
        <p className={styles.heroText}>
          Write your test cases in C++, upload them to the grader, and run the
          contest.
        </p>
      </div>
      <HeroIllustration className={styles.heroIllustration} />
    </header>
  );
}

function Tool({id, children}: {id: string; children: ReactNode}) {
  const {name, logo} = products.find((product) => product.id === id)!;
  return (
    <li className={styles.tool}>
      <img className={styles.logo} src={useBaseUrl(logo)} alt="" />
      <Heading as="h3">
        <Link to={`/${id}`}>{name}</Link>
      </Heading>
      <p className={styles.description}>{children}</p>
    </li>
  );
}

function Tools() {
  return (
    <section className="section">
      <Heading as="h2" className={clsx('section-title', styles.toolsTitle)}>
        The tools
      </Heading>
      <ul className={styles.tools}>
        <Tool id="tcframe">
          A C++ framework for generating test cases, with declarative input/output
          formats and constraints.
        </Tool>
        <Tool id="judgels">
          A programming contest platform for IOI- and ICPC-style contests, with
          batch, interactive, output-only, and functional problems.
        </Tool>
      </ul>
    </section>
  );
}

export default function Home(): ReactNode {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout description={siteConfig.tagline}>
      <Hero />
      <main>
        <Tools />
      </main>
    </Layout>
  );
}
