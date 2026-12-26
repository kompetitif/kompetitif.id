import type {ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Heading from '@theme/Heading';
import IconExternalLink from '@theme/Icon/ExternalLink';
import Layout from '@theme/Layout';
import HeroIllustration from '@site/src/components/illustrations/Hero';
import JudgelsIllustration from '@site/src/components/illustrations/Judgels';
import TCFrameIllustration from '@site/src/components/illustrations/TCFrame';
import products from '@site/src/data/products';
import styles from './index.module.css';

function Hero() {
  return (
    <header className={clsx('panel', styles.hero)}>
      <div>
        <Heading as="h1" className={styles.heroTitle}>
          Run your own programming contest
        </Heading>
        <p className={styles.heroText}>
          Open-source competitive programming tools for generating test cases and
          judging submissions.
        </p>
        <div className={clsx('actions', styles.heroActions)}>
          <Link className="button button--primary button--lg" to="/tcframe">
            Prepare test cases
          </Link>
          <Link
            className="button button--outline button--primary button--lg"
            to="/judgels">
            Run a contest
          </Link>
        </div>
      </div>
      <HeroIllustration className={styles.heroIllustration} />
    </header>
  );
}

type ToolProps = {
  id: string;
  illustration: ReactNode;
  children: ReactNode;
};

function Tool({id, illustration, children}: ToolProps) {
  const {name, logo} = products.find((product) => product.id === id)!;
  return (
    <li className={styles.tool}>
      <div className={styles.cover}>{illustration}</div>
      <div className={styles.toolContent}>
        <Heading as="h3" className={styles.toolName}>
          <img className={styles.logo} src={useBaseUrl(logo)} alt="" />
          <Link to={`/${id}`}>{name}</Link>
        </Heading>
        <p className={styles.description}>{children}</p>
      </div>
    </li>
  );
}

function Tools() {
  return (
    <section className="section">
      <Heading as="h2" className={clsx('section-title', styles.sectionTitle)}>
        For setters and organizers
      </Heading>
      <ul className={styles.tools}>
        <Tool id="tcframe" illustration={<TCFrameIllustration />}>
          A C++ framework for generating test cases, with declarative input/output
          formats and constraints.
        </Tool>
        <Tool id="judgels" illustration={<JudgelsIllustration />}>
          A platform for IOI- and ICPC-style contests, with batch, interactive,
          output-only, and functional problems.
        </Tool>
      </ul>
    </section>
  );
}

const USERS: {name: string; description: string; url: string}[] = [
  {
    name: 'TLX',
    description: 'Online judge',
    url: 'https://tlx.toki.id',
  },
  {
    name: 'OSN Informatika',
    description: 'Indonesian National Olympiad in Informatics',
    url: 'https://osn.toki.id',
  },
  {
    name: 'Liga Kompetitif Indonesia',
    description: 'Indonesian competitive programming league',
    url: 'https://kompetitif.id/liga',
  },
];

function TrustedBy() {
  return (
    <section className={clsx('section', styles.trustedBy)}>
      <Heading as="h2" className={clsx('section-title', styles.sectionTitle)}>
        Trusted by
      </Heading>
      <ul className={styles.users}>
        {USERS.map(({name, description, url}) => (
          <li key={name}>
            <span className={styles.userName}>
              <Link href={url}>
                {name}
                <IconExternalLink />
              </Link>
            </span>
            <span className={styles.userDescription}>{description}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function Home(): ReactNode {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout
      title="Run your own programming contest"
      description={siteConfig.tagline}>
      <Hero />
      <main>
        <Tools />
        <TrustedBy />
      </main>
    </Layout>
  );
}
