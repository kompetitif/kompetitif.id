import Verdict from './Verdict';
import styles from './styles.module.css';

function TestCase({y, n, valid}: {y: number; n: number; valid: boolean}) {
  return (
    <g transform={`translate(340 ${y})`}>
      <rect className={styles.device} width={172} height={48} rx={6} />
      <text className={styles.largeCode} x={18} y={30}>
        N = {n}
      </text>
      <Verdict x={128} y={9} width={32} height={31} correct={valid} />
    </g>
  );
}

// A constraint, with a test case that satisfies it and one that does not.
export default function TCFrame() {
  return (
    <svg className={styles.illustration} viewBox="0 0 560 200" aria-hidden="true">
      <path
        className={styles.cable}
        d="M262 100C310 100 292 60 340 60M262 100C310 100 292 140 340 140"
      />
      <rect
        className={styles.device}
        x={48}
        y={68}
        width={214}
        height={64}
        rx={6}
      />
      <text className={styles.largeCode} x={68} y={106}>
        {'CONS(N <= 1000);'}
      </text>
      <TestCase y={36} n={1000} valid />
      <TestCase y={116} n={1001} valid={false} />
    </svg>
  );
}
