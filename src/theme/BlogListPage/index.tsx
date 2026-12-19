import type {ReactNode} from 'react';
import clsx from 'clsx';
import {
  HtmlClassNameProvider,
  PageMetadata,
  ThemeClassNames,
} from '@docusaurus/theme-common';
import type {Props} from '@theme/BlogListPage';
import BlogListPageStructuredData from '@theme/BlogListPage/StructuredData';
import BlogListPaginator from '@theme/BlogListPaginator';
import Heading from '@theme/Heading';
import Layout from '@theme/Layout';
import SearchMetadata from '@theme/SearchMetadata';
import PostCard, {type Post} from '@site/src/components/PostCard';
import styles from './styles.module.css';

const yearFormat = new Intl.DateTimeFormat('id-ID', {
  year: 'numeric',
  timeZone: 'Asia/Jakarta',
});

function groupByYear(posts: Post[]): [string, Post[]][] {
  const years = new Map<string, Post[]>();
  for (const post of posts) {
    const year = yearFormat.format(new Date(post.date));
    years.set(year, [...(years.get(year) ?? []), post]);
  }
  return [...years];
}

// Shows the latest post prominently, and the others in a grid for each year.
export default function BlogListPage(props: Props): ReactNode {
  const {metadata, items} = props;
  const posts: Post[] = items.map(({content: {metadata: post}}) => ({
    title: post.title,
    permalink: post.permalink,
    date: new Date(post.date).toISOString(),
    description: post.description,
    authors: post.authors.flatMap(({name}) => name ?? []),
    tags: post.tags.map(({label}) => label),
  }));
  const featured = metadata.page === 1 ? posts[0] : undefined;

  return (
    <HtmlClassNameProvider
      className={clsx(
        ThemeClassNames.wrapper.blogPages,
        ThemeClassNames.page.blogListPage,
      )}>
      <PageMetadata
        title={metadata.blogTitle}
        description={metadata.blogDescription}
      />
      <SearchMetadata tag="blog_posts_list" />
      <BlogListPageStructuredData {...props} />
      <Layout>
        <main className={styles.page}>
          <Heading as="h1" className={styles.title}>
            {metadata.blogTitle}
          </Heading>
          {featured && <PostCard post={featured} index={0} featured />}
          {groupByYear(posts.filter((post) => post !== featured)).map(
            ([year, yearPosts]) => (
              <section key={year}>
                <Heading as="h2" className={styles.year}>
                  {year}
                </Heading>
                <div className={styles.posts}>
                  {yearPosts.map((post) => (
                    <PostCard
                      key={post.permalink}
                      post={post}
                      index={posts.indexOf(post)}
                    />
                  ))}
                </div>
              </section>
            ),
          )}
          <BlogListPaginator metadata={metadata} />
        </main>
      </Layout>
    </HtmlClassNameProvider>
  );
}
