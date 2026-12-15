import styles from './styles.module.css';

const POINTS = [
  100, 80, 60, 50, 40, 30, 25, 20, 15, 12, 10, 8, 6, 5, 4, 3, 2, 2, 1, 1,
];

// Points for each rank in a contest.
export default function LeaguePoints() {
  return (
    <dl className={styles.grid}>
      {POINTS.map((points, i) => (
        <div key={i} className={styles.cell}>
          <dt>#{i + 1}</dt>
          <dd>{points}</dd>
        </div>
      ))}
    </dl>
  );
}
