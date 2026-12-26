import Key from './Key';
import styles from './styles.module.css';

type Props = {
  x: number;
  y: number;
  width: number;
  height: number;
  correct: boolean;
};

// A key with a tick, or a red one with a cross.
export default function Verdict({x, y, width, height, correct}: Props) {
  const centerX = x + width / 2;
  const centerY = y + height / 2 - 1;
  return (
    <>
      <Key x={x} y={y} width={width} height={height} red={!correct} />
      <path
        className={correct ? styles.tick : styles.cross}
        d={
          correct
            ? `M${centerX - 5.5} ${centerY + 0.3}l4 4l7.5 -8`
            : `M${centerX - 4.5} ${centerY - 4.5}l9 9m0 -9l-9 9`
        }
      />
    </>
  );
}
