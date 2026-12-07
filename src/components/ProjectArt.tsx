/** Small decorative illustrations for the project cards. */

function Diagram() {
  const boxes = [
    { x: 30, y: 70, label: 'Prompt' },
    { x: 160, y: 25, label: 'LLM' },
    { x: 160, y: 115, label: 'Vector DB' },
    { x: 290, y: 70, label: 'Mermaid' },
  ]
  return (
    <svg viewBox="0 0 400 180" className="h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id="dg-stroke" x1="0" x2="1">
          <stop offset="0" stopColor="#c4b5fd" />
          <stop offset="1" stopColor="#67e8f9" />
        </linearGradient>
        <marker id="dg-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0 0L10 5L0 10z" fill="#a5b4fc" />
        </marker>
      </defs>
      <g stroke="#a5b4fc" strokeWidth="1.5" fill="none" markerEnd="url(#dg-arrow)" opacity="0.85">
        <path d="M110 90 C135 90 135 45 158 45" />
        <path d="M110 90 C135 90 135 135 158 135" />
        <path d="M240 45 C265 45 265 90 288 90" />
        <path d="M240 135 C265 135 265 90 288 90" />
      </g>
      {boxes.map((b) => (
        <g key={b.label}>
          <rect x={b.x} y={b.y} width="80" height="40" rx="10" fill="rgb(255 255 255 / 0.07)" stroke="url(#dg-stroke)" strokeWidth="1.5" />
          <text x={b.x + 40} y={b.y + 24.5} textAnchor="middle" fontSize="11.5" fill="rgb(255 255 255 / 0.85)" fontFamily="Inter, sans-serif">
            {b.label}
          </text>
        </g>
      ))}
    </svg>
  )
}

function Traffic() {
  const heights = [22, 38, 30, 54, 46, 70, 58, 84, 66, 92, 74, 60, 80, 98, 72, 56, 76, 64, 48, 68, 52, 40, 58, 34]
  const line = heights.map((h, i) => `${28 + i * 14.6},${150 - h - 10}`).join(' ')
  return (
    <svg viewBox="0 0 400 180" className="h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id="tr-bar" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#67e8f9" stopOpacity="0.75" />
          <stop offset="1" stopColor="#67e8f9" stopOpacity="0.05" />
        </linearGradient>
      </defs>
      {heights.map((h, i) => (
        <rect key={i} x={24 + i * 14.6} y={150 - h} width="8" height={h} rx="2" fill="url(#tr-bar)" />
      ))}
      <polyline points={line} fill="none" stroke="#a5f3fc" strokeWidth="2" strokeLinejoin="round" />
      <g fontFamily="Inter, sans-serif" fontSize="10.5" fill="rgb(255 255 255 / 0.8)">
        {['TCP', 'UDP', 'ICMP', 'IPv6'].map((p, i) => (
          <g key={p}>
            <rect x={24 + i * 56} y="18" width="48" height="20" rx="10" fill="rgb(255 255 255 / 0.08)" stroke="rgb(255 255 255 / 0.15)" />
            <text x={48 + i * 56} y="31.5" textAnchor="middle">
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
    { x: 40, cards: [34, 22, 28] },
    { x: 152, cards: [24, 40] },
    { x: 264, cards: [30, 20, 24] },
  ]
  return (
    <svg viewBox="0 0 400 180" className="h-full w-full" aria-hidden="true">
      {columns.map((c, ci) => {
        let y = 44
        return (
          <g key={c.x}>
            <rect x={c.x} y="22" width="96" height="10" rx="5" fill={['#f0abfc', '#c4b5fd', '#a5b4fc'][ci]} opacity="0.7" />
            {c.cards.map((h, i) => {
              const top = y
              y += h + 8
              return (
                <g key={i}>
                  <rect x={c.x} y={top} width="96" height={h} rx="7" fill="rgb(255 255 255 / 0.08)" stroke="rgb(255 255 255 / 0.14)" />
                  <rect x={c.x + 9} y={top + 9} width={50 + ((i * 17 + ci * 11) % 30)} height="5" rx="2.5" fill="rgb(255 255 255 / 0.35)" />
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
  diagramly: { bg: 'from-violet-600/45 via-indigo-700/20 to-transparent', Art: Diagram },
  'network-traffic-analyser': { bg: 'from-cyan-500/35 via-sky-700/20 to-transparent', Art: Traffic },
  notesense: { bg: 'from-fuchsia-600/40 via-violet-700/20 to-transparent', Art: Board },
}

export function ProjectArt({ name }: { name: string }) {
  const entry = art[name] ?? art.diagramly
  const { Art } = entry
  return (
    <div className={`relative h-44 overflow-hidden rounded-t-[1.2rem] bg-linear-to-br ${entry.bg}`}>
      <div className="dots absolute inset-0 opacity-60" />
      <div className="absolute inset-0 p-3 transition-transform duration-500 group-hover:scale-[1.04]">
        <Art />
      </div>
    </div>
  )
}
