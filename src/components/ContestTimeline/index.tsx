import clsx from 'clsx';
import Link from '@docusaurus/Link';
import Heading from '@theme/Heading';
import styles from './styles.module.css';

export type Contest = {
  name: string;
  date?: string;
  fullName: string;
  organizer: string;
  // Parts of the contest that each give league points, with the slug of
  // those that are on TLX.
  parts: {label: string; slug?: string}[];
  // Only for an ongoing season.
  status?: 'scored' | 'held' | 'upcoming';
};

const STATUS_LABELS: Record<NonNullable<Contest['status']>, string> = {
  scored: 'Poin sudah masuk',
  held: 'Menunggu poin',
  upcoming: 'Akan datang',
};

// Keeps each date of a range on one line, so that only the dash can break.
function formatDate(date: string): string {
  return date
    .split(' – ')
    .map((part) => part.replaceAll(' ', '\u00a0'))
    .join(' – ');
}

// Shows the latest contest first. The contests are given in chronological order.
export default function ContestTimeline({contests}: {contests: Contest[]}) {
  return (
    <ol reversed className={styles.timeline}>
      {[...contests].reverse().map((contest) => (
        <li
          key={contest.name}
          className={clsx(styles.item, styles[contest.status ?? 'scored'])}>
          <div className={styles.date}>{contest.date ? formatDate(contest.date) : 'Tanggal menyusul'}</div>
          <div className={styles.content}>
            <div className={styles.header}>
              <Heading as="h2" className={styles.name}>
                {contest.name}
              </Heading>
              {contest.status && (
                <span className={styles.status}>
                  {STATUS_LABELS[contest.status]}
                </span>
              )}
            </div>
            <p className={styles.description}>
              <em>{contest.fullName}</em>, diselenggarakan oleh{' '}
              {contest.organizer}.
            </p>
            <ul className={styles.parts}>
              {contest.parts.map(({label, slug}) => (
                <li key={label}>
                  {slug ? (
                    <Link
                      className={styles.part}
                      to={`https://tlx.toki.id/contests/${slug}`}
                      title="Lihat di TLX">
                      {label}
                    </Link>
                  ) : (
                    <span className={styles.part}>{label}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </li>
      ))}
    </ol>
  );
}
