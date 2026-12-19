import type {ComponentProps, ReactNode} from 'react';
import BlogPostPage from '@theme-original/BlogPostPage';

// Hides the sidebar listing all posts, which is only useful on the blog index.
export default function BlogPostPageWrapper(
  props: ComponentProps<typeof BlogPostPage>,
): ReactNode {
  return <BlogPostPage {...props} sidebar={{title: '', items: []}} />;
}
