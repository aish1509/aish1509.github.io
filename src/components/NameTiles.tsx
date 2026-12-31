import { useState } from 'react';
import styles from './NameTiles.module.css';

const LETTERS = [...'Aishwarya'];
const LOOKS = [styles.circle, styles.square, styles.arch, styles.leaf, styles.tilted, styles.drop];
const STARTING_LOOKS = [0, 1, 2, 3, 4, 5, 1, 0, 3];

/** Picks any look except the current one, so every tile visibly changes. */
function pickDifferentLook(current: number) {
  const step = 1 + Math.floor(Math.random() * (LOOKS.length - 1));
  return (current + step) % LOOKS.length;
}

export function useNameTiles() {
  const [looks, setLooks] = useState(STARTING_LOOKS);

  function changeTile(position: number) {
    setLooks((current) =>
      current.map((look, index) => (index === position ? (look + 1) % LOOKS.length : look)),
    );
  }

  function shuffle() {
    setLooks((current) => current.map(pickDifferentLook));
  }

  return { looks, changeTile, shuffle };
}

interface NameTilesProps {
  looks: number[];
  onTileClick: (position: number) => void;
}

export function NameTiles({ looks, onTileClick }: NameTilesProps) {
  return (
    <div className={styles.grid} role="group" aria-label="Aishwarya, in nine tiles you can restyle">
      {LETTERS.map((letter, index) => (
        <button
          key={index}
          type="button"
          className={`${styles.tile} ${LOOKS[looks[index] ?? 0]}`}
          aria-label={`Letter ${letter.toUpperCase()}, change its style`}
          onClick={() => onTileClick(index)}
        >
          {letter}
        </button>
      ))}
    </div>
  );
}
