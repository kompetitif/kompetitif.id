import clsx from 'clsx';
import styles from './styles.module.css';

type Problem = {
  name: string;
  points: number;
};

type Result = {
  status: 'first' | 'accepted' | 'rejected';
  wrongAttempts: number;
  time?: string;
} | null;

type Entry = {
  rank: number;
  trophy: boolean;
  username: string;
  name: string;
  affiliation: string;
  score: number;
  penalty: string;
  results: Result[];
};

export type ScoreboardData = {
  problems: Problem[];
  entries: Entry[];
};

function ResultCell({result}: {result: Result}) {
  if (!result) {
    return (
      <td className={styles.score}>
        <strong>–</strong>
        <small>–</small>
      </td>
    );
  }
  return (
    <td className={clsx(styles.score, styles[result.status])}>
      <strong>+{result.wrongAttempts || ''}</strong>
      <small>{result.time ?? '–'}</small>
    </td>
  );
}

export default function Scoreboard({data}: {data: ScoreboardData}) {
  return (
    <div className={styles.wrapper}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>#</th>
            <th>Username</th>
            <th>Peserta</th>
            <th className={styles.score}>Total</th>
            {data.problems.map((p) => (
              <th key={p.name} className={styles.score}>
                {p.name}
                <small>{p.points}</small>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.entries.map((e) => (
            <tr key={e.username}>
              <td>
                {e.rank}
                {e.trophy && ' 🏆'}
              </td>
              <td>{e.username}</td>
              <td className={styles.participant}>
                {e.name}
                <small>{e.affiliation}</small>
              </td>
              <td className={styles.score}>
                <strong>{e.score}</strong>
                <small>{e.penalty}</small>
              </td>
              {e.results.map((r, i) => (
                <ResultCell key={data.problems[i].name} result={r} />
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
