import Verdict from './Verdict';
import styles from './styles.module.css';

// The lines of code in the solution, as indentations and widths.
const CODE = [
  {indent: 0, width: 58},
  {indent: 12, width: 66},
  {indent: 12, width: 44},
  {indent: 0, width: 14},
];

// A solution sent to the cloud, with the verdict it gets.
export default function Judgels() {
  return (
    <svg className={styles.illustration} viewBox="0 0 560 200" aria-hidden="true">
      <path className={styles.cable} d="M200 100H340" />
      <path
        className={styles.device}
        transform="translate(269 102)"
        d="M-18 18H19.5A12 12 0 0 0 22.5 -5.6A15 15 0 0 0 -4.5 -15A9.8 9.8 0 0 0 -21.2 -5.6A12 12 0 0 0 -18 18z"
      />
      <g transform="translate(80 32)">
        <path
          className={styles.device}
          d="M6 0H94L120 26V130a6 6 0 0 1 -6 6H6a6 6 0 0 1 -6 -6V6a6 6 0 0 1 6 -6z"
        />
        <path className={styles.line} d="M94 0V26H120" />
        <text className={styles.label} x={60} y={50} textAnchor="middle">
          solution.cpp
        </text>
        {CODE.map(({indent, width}, i) => (
          <rect
            key={i}
            className={styles.name}
            x={14 + indent}
            y={68 + i * 14}
            width={width}
            height={6}
            rx={2}
          />
        ))}
      </g>
      <g transform="translate(340 78)">
        <rect className={styles.device} width={140} height={44} rx={6} />
        <text className={styles.code} x={16} y={27}>
          Accepted
        </text>
        <Verdict x={102} y={8.5} width={28} height={27} correct />
      </g>
    </svg>
  );
}
