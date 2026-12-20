import Translate from '@docusaurus/Translate';
import {SkipToContentLink} from '@docusaurus/theme-common';
import styles from './styles.module.css';

// The default label is always in the language of the site, not of the page.
export default function SkipToContent() {
  return (
    <SkipToContentLink className={styles.skipToContent}>
      <Translate id="theme.common.skipToMainContent">
        Skip to main content
      </Translate>
    </SkipToContentLink>
  );
}
