import type {ReactNode} from 'react';
import Head from '@docusaurus/Head';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useCurrentProduct from '@site/src/hooks/useCurrentProduct';

// Sets the favicon to the logo of the current product, or of Kompetitif elsewhere.
export default function Root({children}: {children: ReactNode}) {
  const product = useCurrentProduct();
  const favicon = useBaseUrl(product?.favicon ?? '/img/favicon.svg');
  return (
    <>
      <Head>
        <link rel="icon" href={favicon} />
      </Head>
      {children}
    </>
  );
}
