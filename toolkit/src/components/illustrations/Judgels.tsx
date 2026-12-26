import Key from './Key';
import styles from './styles.module.css';

const SCALE = 2;
const HEIGHT = 62;

const PROBLEM_TYPES = [
  {label: 'Batch', x: 0, y: 0, width: 126},
  {label: 'Interactive', x: 126, y: 0, width: 194},
  {label: 'Output-only', x: 0, y: HEIGHT, width: 172},
  {label: 'Functional', x: 172, y: HEIGHT, width: 148},
];

// A keyboard with a key for each problem type.
export default function Judgels() {
  return (
    <svg className={styles.illustration} viewBox="0 0 560 200" aria-hidden="true">
      <path
        className={styles.cable}
        d="M448 100C510 100 500 60 562 60"
      />
      <g transform="translate(120 38)">
        <rect
          className={styles.device}
          x={-8}
          y={-8}
          width={336}
          height={2 * HEIGHT + 16}
          rx={8}
        />
        {PROBLEM_TYPES.map(({label, x, y, width}) => (
          <g key={label} transform={`translate(${x} ${y})`}>
            <g transform={`scale(${SCALE})`}>
              <Key
                x={0}
                y={0}
                width={width / SCALE}
                height={HEIGHT / SCALE}
              />
            </g>
            <text
              className={styles.keyLabel}
              x={width / 2}
              y={HEIGHT / 2 + 3}
              textAnchor="middle">
              {label}
            </text>
          </g>
        ))}
      </g>
    </svg>
  );
}
