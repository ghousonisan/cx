import { cs } from "./asset";
import { cx } from "@/lib/cx";
import styles from "./desk-pieces.module.css";

/**
 * The five papers of mukkani-desk.webp as separate pictures, each with its own shadow,
 * so they can glide into place. Being plain pictures, they are moved by the graphics
 * card alone and stay smooth on slow devices. Together they look the same as the
 * whole picture. Sizes and places are in the picture's own 1409 x 1649 pixels.
 *
 * `from` leads from a paper's place back to the pile in the middle.
 */

const WIDTH = 1409;
const HEIGHT = 1649;

// In stacking order, the lowest paper first.
const PIECES = [
  { id: "book", x: 233, y: 121, width: 1075, height: 1256, from: [-70, 165], turn: 8 },
  { id: "sheet", x: 59, y: 642, width: 1067, height: 789, from: [113, -165], turn: -11 },
  { id: "copy", x: 660, y: 1040, width: 711, height: 598, from: [-310, -462], turn: 14 },
  { id: "pink", x: 0, y: 482, width: 506, height: 490, from: [451, 148], turn: -22 },
  { id: "yellow", x: 880, y: 0, width: 528, height: 528, from: [-437, 610], turn: 22 },
];

export const PIECE_COUNT = PIECES.length;

const percent = (part, whole) => `${(part / whole) * 100}%`;

export function DeskPieces({ playing, onReady }) {
  // Decoded up front, so no paper is unpacked while it moves.
  const ready = ({ currentTarget }) => currentTarget.decode().catch(() => {}).then(onReady);

  return (
    <div className={cx(styles.pieces, playing && styles.playing)} aria-hidden="true">
      {PIECES.map(({ id, x, y, width, height, from, turn }, index) => (
        <img
          key={id}
          src={cs(`mukkani-desk-${id}.webp`)}
          width={width}
          height={height}
          alt=""
          loading="lazy"
          onLoad={ready}
          onError={onReady}
          style={{
            left: percent(x, WIDTH),
            top: percent(y, HEIGHT),
            width: percent(width, WIDTH),
            "--x": percent(from[0], width),
            "--y": percent(from[1], height),
            "--turn": `${turn}deg`,
            "--wait": `${index * 0.13}s`,
          }}
        />
      ))}
    </div>
  );
}
