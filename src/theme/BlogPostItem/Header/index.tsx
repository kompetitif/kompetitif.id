import type {ReactNode} from 'react';
import {useBlogPost} from '@docusaurus/plugin-content-blog/client';
import BlogPostItemHeaderTitle from '@theme/BlogPostItem/Header/Title';
import BlogPostItemHeaderInfo from '@theme/BlogPostItem/Header/Info';
import styles from './styles.module.css';

export default function BlogPostItemHeader(): ReactNode {
  const {metadata} = useBlogPost();
  const authors = metadata.authors
    .map((author) => author.name)
    .filter(Boolean)
    .join(', ');

  return (
    <header>
      <BlogPostItemHeaderTitle />
      <div className={styles.info}>
        <BlogPostItemHeaderInfo />
        {authors && (
          <>
            {' · '}
            <span translate="no">{authors}</span>
          </>
        )}
      </div>
    </header>
  );
}
