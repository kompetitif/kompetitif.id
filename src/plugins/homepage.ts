import type {Plugin} from '@docusaurus/types';
import type {BlogContent} from '@docusaurus/plugin-content-blog';

const LATEST_POSTS = 3;

export type HomepageData = {
  posts: {
    title: string;
    permalink: string;
    date: string;
    description: string;
    authors: string[];
    tags: string[];
  }[];
};

// Exposes the latest blog posts to the homepage.
export default function homepagePlugin(): Plugin {
  return {
    name: 'homepage',
    allContentLoaded({allContent, actions}) {
      const blog = allContent['docusaurus-plugin-content-blog']
        .default as BlogContent;

      const data: HomepageData = {
        posts: blog.blogPosts.slice(0, LATEST_POSTS).map(({metadata}) => ({
          title: metadata.title,
          permalink: metadata.permalink,
          date: metadata.date.toISOString(),
          description: metadata.description,
          authors: metadata.authors.flatMap(({name}) => name ?? []),
          tags: metadata.tags.map(({label}) => label),
        })),
      };
      actions.setGlobalData(data);
    },
  };
}
