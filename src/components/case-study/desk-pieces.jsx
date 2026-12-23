import { cs } from "./asset";
import styles from "./desk-pieces.module.css";

/**
 * The five papers of mukkani-desk.webp, cut out of the flat picture so each can
 * move into place on its own. Coordinates are the picture's own 1409 x 1649 pixels. The two
 * papers that lie under others are redrawn blank, with only the writing taken from
 * the picture, so no scrap or shadow of a neighbour travels with them.
 */

const WIDTH = 1409;
const HEIGHT = 1649;

const PINK = [[135, 529], [411, 570], [373, 828], [95, 787]];
const YELLOW = [[976, 88], [1273, 47], [1313, 345], [1017, 385]];
const COPY = [[774, 1089], [1275, 1113], [1255, 1494], [755, 1468]];
const SHEET = [[155, 749], [996, 690], [1033, 1227], [192, 1287]];
const BOOK = [[413, 170], [1211, 240], [1132, 1150], [335, 1081]];

/** Closed path through the corners, each rounded by `r`. */
const rounded = (points, r = 14) =>
  `${points
    .map(([x, y], i) => {
      const towards = ([px, py]) => {
        const d = Math.hypot(px - x, py - y);
        return `${x + ((px - x) * r) / d} ${y + ((py - y) * r) / d}`;
      };
      const before = points.at(i - 1);
      const after = points[(i + 1) % points.length];
      return `${i ? "L" : "M"}${towards(before)}Q${x} ${y} ${towards(after)}`;
    })
    .join("")}Z`;

/** Straight path, grown a little to take the neighbour's soft edge with it. */
const grown = (points, by = 9) => {
  const cx = points.reduce((sum, [x]) => sum + x, 0) / points.length;
  const cy = points.reduce((sum, [, y]) => sum + y, 0) / points.length;
  return `M${points.map(([x, y]) => `${x + Math.sign(x - cx) * by} ${y + Math.sign(y - cy) * by}`).join("L")}Z`;
};

/** Keeps colours as they are up to 80% brightness, then climbs quickly to white. */
const INK_CURVE = [...Array.from({ length: 17 }, (_, i) => i / 20), 0.92, 1, 1, 1].join(" ");

const range = (n) => Array.from({ length: n }, (_, i) => i);

function BlankBook() {
  return (
    <g transform="translate(413 170) rotate(5)">
      <rect x={-20} y={-20} width={860} height={980} fill="#fffef9" />
      {range(15).map((i) => (
        <path key={i} d={`M-20 ${120 + i * 57.9}H840`} stroke="#dfe5ee" strokeWidth={2} />
      ))}
      <path d="M115 0V960" stroke="#ecb9b0" strokeWidth={3} />
    </g>
  );
}

function BlankSheet() {
  return (
    <g transform="translate(155 749) rotate(-4)">
      <rect x={-20} y={-20} width={900} height={600} fill="#ffffff" />
      <rect x={-20} y={-20} width={900} height={86} fill="#e7f1ec" />
      {range(8).map((i) => (
        <path key={i} d={`M-20 ${128 + i * 56}H880`} stroke="#e3e6ea" strokeWidth={2} />
      ))}
      {range(6).map((i) => (
        <path key={i} d={`M${137 + i * 140} 66V600`} stroke="#e3e6ea" strokeWidth={2} />
      ))}
    </g>
  );
}

// In stacking order, the lowest paper first.
const PIECES = [
  { id: "book", outline: BOOK, covers: [SHEET, YELLOW, PINK, COPY], Blank: BlankBook },
  { id: "sheet", outline: SHEET, covers: [PINK, COPY], Blank: BlankSheet },
  { id: "copy", outline: COPY },
  { id: "pink", outline: PINK },
  { id: "yellow", outline: YELLOW },
];

export function DeskPieces() {
  return (
    <div className={styles.pieces} aria-hidden="true">
      {PIECES.map(({ id, outline, covers, Blank }) => (
        <svg key={id} viewBox={`0 0 ${WIDTH} ${HEIGHT}`} className={`${styles.piece} ${styles[id]}`}>
          <clipPath id={`desk-${id}`}>
            <path d={rounded(outline)} />
          </clipPath>
          <g clipPath={`url(#desk-${id})`}>
            {covers ? (
              <>
                <mask id={`desk-${id}-writing`} maskUnits="userSpaceOnUse" width={WIDTH} height={HEIGHT}>
                  <rect width={WIDTH} height={HEIGHT} fill="#ffffff" />
                  {covers.map((points) => (
                    <path key={points[0].join()} d={grown(points)} />
                  ))}
                </mask>
                {/* Turns paper and soft shadow to white, which multiply then drops. */}
                <filter id={`desk-${id}-ink`} colorInterpolationFilters="sRGB">
                  <feComponentTransfer>
                    <feFuncR type="table" tableValues={INK_CURVE} />
                    <feFuncG type="table" tableValues={INK_CURVE} />
                    <feFuncB type="table" tableValues={INK_CURVE} />
                  </feComponentTransfer>
                </filter>
                <Blank />
              </>
            ) : null}
            <g className={covers && styles.ink} mask={covers && `url(#desk-${id}-writing)`}>
              <image
                href={cs("mukkani-desk.webp")}
                width={WIDTH}
                height={HEIGHT}
                filter={covers && `url(#desk-${id}-ink)`}
              />
            </g>
          </g>
        </svg>
      ))}
    </div>
  );
}
