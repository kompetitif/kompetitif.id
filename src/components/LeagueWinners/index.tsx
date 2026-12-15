import type {ScoreboardData} from '@site/src/components/Scoreboard';
import styles from './styles.module.css';

// The participants who got a trophy in the final.
export default function LeagueWinners({data}: {data: ScoreboardData}) {
  return (
    <ol className={styles.winners}>
      {data.entries
        .filter(({trophy}) => trophy)
        .map(({rank, username, name, affiliation}) => (
          <li key={username}>
            <span className={styles.rank}>{rank}</span>
            <strong>{name}</strong>
            <span className={styles.details}>
              {[username, affiliation].filter(Boolean).join(' · ')}
            </span>
          </li>
        ))}
    </ol>
  );
}
