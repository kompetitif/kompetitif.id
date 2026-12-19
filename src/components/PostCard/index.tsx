import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Heading from '@theme/Heading';
import styles from './styles.module.css';

export type Post = {
  title: string;
  permalink: string;
  date: string;
  description: string;
  authors: string[];
  tags: string[];
};

const dateFormat = new Intl.DateTimeFormat('id-ID', {
  dateStyle: 'long',
  timeZone: 'Asia/Jakarta',
});

// The parts of the map shown on the covers, so that adjacent ones differ.
const MAP_POSITIONS = ['0% 0%', '42% 20%', '100% 60%'];

type Props = {
  post: Post;
  // The position of the post in its list.
  index: number;
  // Shows a large cover, with the text beside it.
  featured?: boolean;
};

export default function PostCard({post, index, featured = false}: Props) {
  const cover = useBaseUrl('/img/archipelago.svg');
  return (
    <article className={clsx(styles.post, featured && styles.featured)}>
      <div className={styles.cover}>
        <span
          className={styles.coverMap}
          style={{
            backgroundImage: `url(${cover})`,
            backgroundPosition: MAP_POSITIONS[index % MAP_POSITIONS.length],
          }}
        />
        {post.tags[0] && <span>{post.tags[0]}</span>}
      </div>
      <div>
        <Heading as={featured ? 'h2' : 'h3'} className={styles.title}>
          <Link to={post.permalink}>{post.title}</Link>
        </Heading>
        <p>{post.description}</p>
        <footer>
          <time dateTime={post.date}>
            {dateFormat.format(new Date(post.date))}
          </time>
          {' · '}
          {post.authors.join(', ')}
        </footer>
      </div>
    </article>
  );
}
