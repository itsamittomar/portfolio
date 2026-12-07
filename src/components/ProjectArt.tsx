/** Flat, outlined illustrations for the project cards. Decorative. */

const INK = '#121212'
const MONO = "'Space Mono', monospace"

/** A white box with a hard black shadow, the building block of every drawing. */
function Box({ x, y, w, h, r = 8, fill = '#fff' }: { x: number; y: number; w: number; h: number; r?: number; fill?: string }) {
  return (
    <>
      <rect x={x + 4} y={y + 4} width={w} height={h} rx={r} fill={INK} />
      <rect x={x} y={y} width={w} height={h} rx={r} fill={fill} stroke={INK} strokeWidth="2.5" />
    </>
  )
}

function Diagram() {
  const boxes = [
    { x: 22, y: 70, label: 'Prompt', fill: '#fff' },
    { x: 152, y: 22, label: 'LLM', fill: '#ff8ac4' },
    { x: 152, y: 118, label: 'Vector DB', fill: '#7aa9ff' },
    { x: 282, y: 70, label: 'Mermaid', fill: '#fff' },
  ]
  return (
    <svg viewBox="0 0 400 180" className="h-full w-full" aria-hidden="true">
      <defs>
        <marker id="dg-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M0 0L10 5L0 10z" fill={INK} />
        </marker>
      </defs>
      <g stroke={INK} strokeWidth="2.5" fill="none" markerEnd="url(#dg-arrow)">
        <path d="M112 90 H130 V42 H148" />
        <path d="M112 90 H130 V138 H148" />
        <path d="M242 42 H260 V90 H278" />
        <path d="M242 138 H260 V90 H278" />
      </g>
      {boxes.map((b) => (
        <g key={b.label}>
          <Box x={b.x} y={b.y} w={90} h={40} fill={b.fill} />
          <text x={b.x + 45} y={b.y + 25} textAnchor="middle" fontSize="12" fontWeight="700" fill={INK} fontFamily={MONO}>
            {b.label}
          </text>
        </g>
      ))}
    </svg>
  )
}

function Traffic() {
  const heights = [26, 44, 34, 60, 50, 78, 62, 92, 70, 100, 80, 64, 86, 58, 74, 48]
  const line = heights.map((h, i) => `${37 + i * 21.5},${160 - h - 14}`).join(' ')
  return (
    <svg viewBox="0 0 400 180" className="h-full w-full" aria-hidden="true">
      {heights.map((h, i) => (
        <rect key={i} x={30 + i * 21.5} y={160 - h} width="14" height={h} rx="2" fill="#fff" stroke={INK} strokeWidth="2.5" />
      ))}
      <line x1="20" y1="160" x2="380" y2="160" stroke={INK} strokeWidth="3" />
      <polyline points={line} fill="none" stroke={INK} strokeWidth="3" strokeLinejoin="round" strokeDasharray="6 5" />
      <g fontFamily={MONO} fontSize="11" fontWeight="700" fill={INK}>
        {['TCP', 'UDP', 'ICMP', 'IPv6'].map((p, i) => (
          <g key={p}>
            <Box x={24 + i * 60} y={14} w={50} h={22} r={6} fill={['#ffd43b', '#ff8ac4', '#5fe3a6', '#fff'][i]} />
            <text x={49 + i * 60} y="29" textAnchor="middle">
              {p}
            </text>
          </g>
        ))}
      </g>
    </svg>
  )
}

function Board() {
  const columns = [
    { x: 30, head: '#ffd43b', cards: [34, 24, 28] },
    { x: 148, head: '#7aa9ff', cards: [26, 42] },
    { x: 266, head: '#5fe3a6', cards: [30, 22, 26] },
  ]
  return (
    <svg viewBox="0 0 400 180" className="h-full w-full" aria-hidden="true">
      {columns.map((c, ci) => {
        let y = 46
        return (
          <g key={c.x}>
            <Box x={c.x} y={14} w={100} h={20} r={6} fill={c.head} />
            {c.cards.map((h, i) => {
              const top = y
              y += h + 9
              return (
                <g key={i}>
                  <rect x={c.x} y={top} width="100" height={h} rx="6" fill="#fff" stroke={INK} strokeWidth="2.5" />
                  <rect x={c.x + 9} y={top + 9} width={42 + ((i * 17 + ci * 11) % 34)} height="5" rx="2.5" fill={INK} />
                </g>
              )
            })}
          </g>
        )
      })}
    </svg>
  )
}

const art: Record<string, { bg: string; Art: () => React.JSX.Element }> = {
  diagramly: { bg: 'bg-yellow', Art: Diagram },
  'network-traffic-analyser': { bg: 'bg-blue', Art: Traffic },
  notesense: { bg: 'bg-pink', Art: Board },
}

export function ProjectArt({ name }: { name: string }) {
  const entry = art[name] ?? art.diagramly
  const { Art } = entry
  return (
    <div className={`relative h-44 overflow-hidden border-b-3 border-ink ${entry.bg}`}>
      <div className="grid-paper absolute inset-0 opacity-70" />
      <div className="absolute inset-0 p-3">
        <Art />
      </div>
    </div>
  )
}
