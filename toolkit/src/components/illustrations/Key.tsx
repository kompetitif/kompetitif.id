import clsx from 'clsx';
import styles from './styles.module.css';

export const KEY = 17; // size of a regular key

type KeyProps = {
  x: number;
  y: number;
  width?: number;
  height?: number;
  red?: boolean;
};

export default function Key({x, y, width = KEY, height = KEY, red}: KeyProps) {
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
