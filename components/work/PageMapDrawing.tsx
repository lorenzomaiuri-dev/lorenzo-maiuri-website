type Box = { x: number; y: number; w: number; h: number; picture?: boolean };

const ARTICLES: Box[] = [
  { x: 20, y: 62, w: 172, h: 150, picture: true },
  { x: 20, y: 222, w: 81, h: 158 },
  { x: 111, y: 222, w: 81, h: 158 },
  { x: 202, y: 222, w: 98, h: 158, picture: true },
];
const SELECTED: Box = { x: 202, y: 62, w: 98, h: 150 };

function TextLines({ x, y, w, count }: { x: number; y: number; w: number; count: number }) {
  return (
    <path
      d={Array.from(
        { length: count },
        (_, i) => `M${x} ${y + i * 9}h${i === count - 1 ? w * 0.6 : w}`,
      ).join("")}
      stroke="var(--color-line)"
      strokeWidth="3"
    />
  );
}

function Article({ box, selected }: { box: Box; selected?: boolean }) {
  const { x, y, w, h, picture } = box;
  const colour = selected ? "var(--color-accent)" : "var(--color-muted)";
  const pictureHeight = picture ? h * 0.42 : 0;
  const textY = y + 38 + pictureHeight;
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        fill={selected ? "var(--color-accent)" : "none"}
        fillOpacity="0.1"
        stroke={colour}
        strokeWidth={selected ? 2.5 : 1}
        strokeDasharray={selected ? undefined : "4 3"}
      />
      <path
        d={`M${x + 9} ${y + 14}h${w - 18}M${x + 9} ${y + 24}h${(w - 18) * 0.7}`}
        stroke={selected ? "var(--color-accent)" : "var(--color-foreground)"}
        strokeWidth="5"
      />
      {picture && (
        <rect
          x={x + 9}
          y={y + 34}
          width={w - 18}
          height={pictureHeight - 4}
          fill="var(--color-surface)"
          stroke="var(--color-line)"
        />
      )}
      <TextLines x={x + 9} y={textY} w={w - 18} count={Math.floor((y + h - textY - 4) / 9)} />
    </g>
  );
}

/** The core of the product: a printed page, its articles mapped, one of them opened. */
export default function PageMapDrawing() {
  return (
    <figure>
      <div className="bg-surface rounded-[6px] px-4 py-8 sm:px-10">
        <svg
          viewBox="0 0 660 410"
          role="img"
          aria-label="A newspaper page with every article outlined. One is selected and opens on a phone."
          className="mx-auto w-full max-w-[660px] h-auto"
        >
          <rect
            x="5"
            y="5"
            width="310"
            height="395"
            fill="var(--color-canvas)"
            stroke="var(--color-foreground)"
          />
          <path d="M95 28h130M20 48h280" stroke="var(--color-foreground)" strokeWidth="1" />
          <path d="M95 28h130" stroke="var(--color-foreground)" strokeWidth="12" />
          {ARTICLES.map((box) => (
            <Article key={`${box.x}-${box.y}`} box={box} />
          ))}
          <Article box={SELECTED} selected />
          <path
            d="M300 137H436"
            stroke="var(--color-accent)"
            strokeWidth="2"
            strokeDasharray="5 5"
          />
          <rect
            x="436"
            y="25"
            width="190"
            height="360"
            rx="22"
            fill="var(--color-canvas)"
            stroke="var(--color-foreground)"
          />
          <path d="M456 72h150M456 88h104" stroke="var(--color-accent)" strokeWidth="9" />
          <TextLines x={456} y={116} w={150} count={27} />
        </svg>
      </div>
      <figcaption className="mt-3 text-[0.9rem] text-muted">
        The backend works out where each article sits on the page, so readers can tap it and open
        it.
      </figcaption>
    </figure>
  );
}
