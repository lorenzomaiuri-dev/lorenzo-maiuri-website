const SIZE = 240;
const TOP = 12;
const GAP = 150;
const ORIGIN_X = 220;

/** Isometric position of a point on layer `level` (0 is the top one). */
function iso(level: number, x: number, y: number) {
  return [ORIGIN_X + 0.866 * (x - y), TOP + level * GAP + 0.5 * (x + y)];
}

function Layer({
  level,
  label,
  children,
}: {
  level: number;
  label: string;
  children: React.ReactNode;
}) {
  const [left, right, front] = [iso(level, 0, SIZE), iso(level, SIZE, 0), iso(level, SIZE, SIZE)];
  const [labelX, labelY] = right;
  return (
    <g>
      <path
        d={`M${left} L${front} L${right} v10 L${front[0]},${front[1] + 10} L${left[0]},${left[1] + 10}z`}
        fill="var(--color-surface)"
        stroke="var(--color-foreground)"
        strokeLinejoin="round"
      />
      <g transform={`matrix(.866 .5 -.866 .5 ${ORIGIN_X} ${TOP + level * GAP})`}>
        <rect
          width={SIZE}
          height={SIZE}
          fill="var(--color-canvas)"
          stroke="var(--color-foreground)"
        />
        {children}
      </g>
      <text x={labelX + 14} y={labelY + 9} fontSize="21" fill="var(--color-foreground)">
        {label}
      </text>
    </g>
  );
}

function Drop({ from }: { from: number }) {
  const [x, y] = iso(from, 200, 200);
  return (
    <line
      x1={x}
      y1={y}
      x2={x}
      y2={y + GAP}
      stroke="var(--color-accent)"
      strokeWidth="2"
      strokeDasharray="5 5"
    />
  );
}

const line = { stroke: "var(--color-muted)", strokeWidth: 1.5, fill: "none" };
const accent = { stroke: "var(--color-accent)", strokeWidth: 3, fill: "none" };
const CELLS = [0, 1, 2, 3, 4];

/** One question, followed down through the three layers it depends on. */
export default function StackDrawing() {
  return (
    <svg
      viewBox="0 0 540 576"
      role="img"
      aria-label="Three stacked layers: AI on top, backend in the middle, platform at the bottom. One question goes down through all of them."
      className="w-full h-auto"
    >
      <Layer level={2} label="Platform">
        {CELLS.flatMap((row) =>
          CELLS.map((col) => {
            const active = row === 4 && col === 4;
            return (
              <rect
                key={`${row}-${col}`}
                x={18 + col * 43}
                y={18 + row * 43}
                width="32"
                height="32"
                {...line}
                {...(active && { fill: "var(--color-accent)", stroke: "var(--color-accent)" })}
              />
            );
          }),
        )}
      </Layer>
      <Drop from={1} />
      <Layer level={1} label="Backend">
        <path d="M54 150V205H105M205 54V105M150 54H205" {...line} />
        <path d="M135 205H185M205 135V185" {...accent} />
        <rect x="24" y="120" width="60" height="30" {...line} />
        <rect x="105" y="190" width="30" height="30" {...line} />
        <rect x="190" y="105" width="30" height="30" {...line} />
        <rect x="120" y="39" width="30" height="30" {...line} />
        <rect x="185" y="185" width="32" height="32" fill="var(--color-accent)" />
      </Layer>
      <Drop from={0} />
      <Layer level={0} label="AI">
        <path d="M24 40H150M24 62H170M24 84H120" {...line} />
        <path d="M24 118H64M78 118H118" {...accent} />
        <rect x="96" y="178" width="122" height="40" rx="6" fill="var(--color-accent)" />
        <path d="M112 198H188" stroke="var(--color-on-accent)" strokeWidth="3" />
      </Layer>
    </svg>
  );
}
