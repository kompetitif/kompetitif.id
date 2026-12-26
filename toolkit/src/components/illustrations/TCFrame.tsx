import Verdict from './Verdict';
import styles from './styles.module.css';

function TestCase({y, n, valid}: {y: number; n: number; valid: boolean}) {
  return (
    <g transform={`translate(304 ${y})`}>
      <rect className={styles.device} width={204} height={44} rx={6} />
      <text className={styles.code} x={16} y={27}>
        {`CASE(N = ${n});`}
      </text>
      <Verdict x={166} y={8.5} width={28} height={27} correct={valid} />
    </g>
  );
}

// A constraint, with a test case that satisfies it and one that does not.
export default function TCFrame() {
  return (
    <svg className={styles.illustration} viewBox="0 0 560 200" aria-hidden="true">
      <path
        className={styles.cable}
        d="M232 100C277 100 259 66 304 66M232 100C277 100 259 134 304 134"
      />
      <rect
        className={styles.device}
        x={52}
        y={72}
        width={180}
        height={56}
        rx={6}
      />
      <text className={styles.code} x={70} y={105}>
        {'CONS(N <= 1000);'}
      </text>
      <TestCase y={44} n={1000} valid />
      <TestCase y={112} n={1001} valid={false} />
    </svg>
  );
}
