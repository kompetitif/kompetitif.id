import type {ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Heading from '@theme/Heading';
import Layout from '@theme/Layout';
import products from '@site/src/data/products';
import styles from './index.module.css';

function Hero() {
  return (
    <header className={clsx('panel', styles.hero)}>
      <Heading as="h1" className={styles.heroTitle}>
        Open-source tools for competitive programming
      </Heading>
    </header>
  );
}

function Tool({id, children}: {id: string; children: ReactNode}) {
  const {name, logo, docs, github} = products.find(
    (product) => product.id === id,
  )!;
  return (
    <li className={styles.tool}>
      <img className={styles.logo} src={useBaseUrl(logo)} alt="" />
      <Heading as="h2">
        <Link to={`/${id}`}>{name}</Link>
      </Heading>
      <p className={styles.description}>{children}</p>
      <div className="actions">
        <Link className="arrow-link" to={docs}>
          Documentation
        </Link>
        <Link className="arrow-link" to={github}>
          GitHub
        </Link>
      </div>
    </li>
  );
}

function Tools() {
  return (
    <section className="section">
      <ul className={styles.tools}>
        <Tool id="judgels">
          A contest system for IOI- and ICPC-style contests, with batch,
          interactive, output-only, and functional problems. Deploy it with Docker
          and Ansible.
        </Tool>
        <Tool id="tcframe">
          A C++ framework for generating test cases. Describe the input format,
          constraints, and test cases in code, and TCFrame checks that every case
          is valid.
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
