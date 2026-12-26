import type {CSSProperties} from 'react';
import clsx from 'clsx';
import styles from './styles.module.css';

// The path of a problem through the tools: a TCFrame spec generates test cases,
// which go to a contest on Judgels. In the style of the illustrations of the
// main site (scripts/keyboard.mjs).

const KEY = 17;

const CODE = [
  'void Constraints() {',
  '  CONS(N <= 1000);',
  '}',
  '',
  'void TestCases() {',
  '  CASE(N = 1);',
  '  CASE(N = 1000);',
  '}',
];

const PROBLEMS = ['A', 'B', 'C', 'D'];

// Contestants from first to last: the width of the name, and for each problem,
// when it was solved, as a position in the order of the animation.
const STANDINGS: {name: number; solved: (number | null)[]}[] = [
  {name: 62, solved: [0, 3, 5, 9]},
  {name: 46, solved: [1, 4, null, 8]},
  {name: 70, solved: [2, null, 7, null]},
  {name: 54, solved: [6, null, null, null]},
];

// The rows of the keyboard, as key widths. They all add up to 11.
const KEYBOARD = [
  [1, 1, 1, 1, 1, 1, 1, 1, 1, 2],
  [1.5, 1, 1, 1, 1, 1, 1, 1, 1, 1.5],
  [1.75, 1, 1, 1, 1, 1, 1, 1, 2.25],
  [1.5, 1.5, 5, 1.5, 1.5],
];
const ENTER = {row: 2, column: 8};

type KeyProps = {
  x: number;
  y: number;
  width?: number;
  height?: number;
  red?: boolean;
};

function Key({x, y, width = KEY, height = KEY, red}: KeyProps) {
  return (
    <g className={clsx(red && styles.red)}>
      <rect
        className={styles.keySide}
        x={x + 0.7}
        y={y + 0.7}
        width={width - 1.4}
        height={height - 1.4}
        rx={1.5}
      />
      <rect
        className={styles.keyTop}
        x={x + 2.3}
        y={y + 1.5}
        width={width - 4.6}
        height={height - 5.2}
        rx={1.1}
      />
    </g>
  );
}

function Editor() {
  return (
    <g transform="translate(12 12)">
      <rect className={styles.device} width={248} height={218} rx={6} />
      <path className={styles.line} d="M0 30H248" />
      <Key x={10} y={8} width={14} height={14} red />
      <Key x={26} y={8} width={14} height={14} />
      <Key x={42} y={8} width={14} height={14} />
      <text className={styles.label} x={236} y={20} textAnchor="end">
        spec.cpp
      </text>
      <text className={styles.code}>
        {CODE.map((line, i) => (
          <tspan key={i} x={16} y={54 + i * 21}>
            {line}
          </tspan>
        ))}
      </text>
    </g>
  );
}

function TestCase({x, name}: {x: number; name: string}) {
  return (
    <g transform={`translate(${x} 62)`}>
      <path
        className={styles.device}
        d="M4 0H42L58 16V70a4 4 0 0 1 -4 4H4a4 4 0 0 1 -4 -4V4a4 4 0 0 1 4 -4z"
      />
      <path className={styles.line} d="M42 0V16H58" />
      <text className={styles.label} x={29} y={48} textAnchor="middle">
        {name}
      </text>
    </g>
  );
}

function Scoreboard() {
  const column = (i: number) => 142 + i * 38;
  const row = (i: number) => 44 + i * 33;
  return (
    <g transform="translate(282 206)">
      <path className={styles.metal} d="M130 188h46v26h-46z" />
      <rect
        className={styles.device}
        x={96}
        y={212}
        width={114}
        height={10}
        rx={3}
      />
      <rect className={styles.device} width={306} height={190} rx={6} />
      {PROBLEMS.map((problem, i) => (
        <text
          key={problem}
          className={styles.label}
          x={column(i) + 15}
          y={27}
          textAnchor="middle">
          {problem}
        </text>
      ))}
      <path className={styles.line} d="M14 37H292" />
      {STANDINGS.map(({name, solved}, i) => (
        <g key={i}>
          <text className={styles.label} x={18} y={row(i) + 20}>
            {i + 1}
          </text>
          <rect
            className={styles.name}
            x={40}
            y={row(i) + 11}
            width={name}
            height={8}
            rx={2}
          />
          {solved.map((order, j) => (
            <g key={j}>
              <Key x={column(j)} y={row(i)} width={30} height={29} />
              {order !== null && (
                <g
                  className={styles.solved}
                  style={{'--order': order} as CSSProperties}>
                  <Key x={column(j)} y={row(i)} width={30} height={29} red />
                  <path
                    className={styles.check}
                    d={`M${column(j) + 9.5} ${row(i) + 13.5}l4 4l7.5 -8`}
                  />
                </g>
              )}
            </g>
          ))}
        </g>
      ))}
    </g>
  );
}

function Keyboard() {
  return (
    <g transform="translate(16 318)">
      <rect
        className={styles.device}
        x={-4}
        y={-4}
        width={11 * KEY + 8}
        height={KEYBOARD.length * KEY + 8}
        rx={4}
      />
      {KEYBOARD.map((widths, row) =>
        widths.map((width, column) => (
          <Key
            key={`${row}-${column}`}
            x={widths.slice(0, column).reduce((a, b) => a + b, 0) * KEY}
            y={row * KEY}
            width={width * KEY}
            red={row === ENTER.row && column === ENTER.column}
          />
        )),
      )}
    </g>
  );
}

export default function HeroIllustration({className}: {className?: string}) {
  return (
    <svg
      className={clsx(styles.illustration, className)}
      viewBox="0 0 600 440"
      role="img"
      aria-label="A TCFrame spec generates test cases, which are used in a contest on Judgels">
      <path
        className={styles.cable}
        d="M260 99H540C600 99 590 160 545 160S500 180 500 206"
      />
      <path
        className={styles.cable}
        d="M110 314C110 262 170 262 190 280S230 340 282 320"
      />
      <Editor />
      <TestCase x={296} name="1.in" />
      <TestCase x={374} name="2.in" />
      <TestCase x={452} name="3.in" />
      <Scoreboard />
      <Keyboard />
    </svg>
  );
}
