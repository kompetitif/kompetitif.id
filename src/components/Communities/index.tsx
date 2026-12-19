import Link from '@docusaurus/Link';
import {useBaseUrlUtils} from '@docusaurus/useBaseUrl';
import Heading from '@theme/Heading';
import communities from '@site/src/data/communities';
import styles from './styles.module.css';

// A row of logos of the communities that support the site.
export default function Communities() {
  const {withBaseUrl} = useBaseUrlUtils();
  return (
    <section className={styles.root}>
      <Heading as="h2" className={styles.title}>
        Didukung oleh
      </Heading>
      <ul className={styles.list}>
        {communities.map(({name, university, logo, url}) => {
          const content = (
            <>
              <img src={withBaseUrl(logo)} alt="" />
              <span>
                {name}
                {university && (
                  <>
                    <br />
                    {university}
                  </>
                )}
              </span>
            </>
          );
          return (
            <li key={name}>
              {url ? (
                <Link className={styles.community} to={url}>
                  {content}
                </Link>
              ) : (
                <span className={styles.community}>{content}</span>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
