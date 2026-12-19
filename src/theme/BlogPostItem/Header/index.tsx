import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import {useBlogPost} from '@docusaurus/plugin-content-blog/client';
import BlogPostItemHeaderTitle from '@theme/BlogPostItem/Header/Title';
import BlogPostItemHeaderInfo from '@theme/BlogPostItem/Header/Info';
import styles from './styles.module.css';

export default function BlogPostItemHeader(): ReactNode {
  const {metadata, isBlogPostPage} = useBlogPost();
  const authors = metadata.authors
    .map((author) => author.name)
    .filter(Boolean)
    .join(', ');

  return (
    <header>
      {isBlogPostPage && (
        <nav className={styles.breadcrumbs} aria-label="Breadcrumb">
          <Link to="/blog">Blog</Link> <span aria-hidden="true">/</span>
        </nav>
      )}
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
