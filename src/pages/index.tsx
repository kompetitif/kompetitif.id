import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';

function Red({children}: {children: ReactNode}) {
  return <span style={{color: 'red'}}>{children}</span>;
}

export default function Home(): ReactNode {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout description={siteConfig.tagline}>
      <main className="container margin-vert--xl text--center">
        <Heading as="h1" className="margin-bottom--lg">
          <Red>Kom</Red>unitas
          <br />
          <Red>Pe</Red>mrograman Kompe<Red>titif</Red>
          <br />
          Indonesia
        </Heading>
        <p className="margin-bottom--lg">
          Informasi seputar kontes pemrograman kompetitif di Indonesia,
          <br />
          dikurasi oleh{' '}
          <Link
            style={{textDecoration: 'underline'}}
            to="https://alumni.toki.id/">
            <strong>Ikatan Alumni TOKI</strong>
          </Link>
          .
        </p>
        <Link
          className="button button--primary"
          style={{whiteSpace: 'normal'}}
          to="/blog/hasil-final-liga-kompetitif-indonesia-musim-1">
          Selamat kepada seluruh finalis Liga Kompetitif Indonesia Musim #1
        </Link>
      </main>
    </Layout>
  );
}
