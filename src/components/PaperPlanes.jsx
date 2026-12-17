// الارتفاع، مدة العبور، بداية الحركة، الحجم
const PLANES = [
  ['16%', 34, -6, 1],
  ['48%', 46, -28, 0.7],
  ['76%', 40, -18, 0.85],
]

export default function PaperPlanes() {
  return (
    <div className="planes" aria-hidden="true">
      {PLANES.map(([top, time, delay, size]) => (
        <div key={top} className="plane" style={{ top, animationDuration: time + 's', animationDelay: delay + 's' }}>
          <svg viewBox="0 0 150 40" width={150 * size} fill="none">
            <path d="M2 30Q30 12 55 26T108 20" stroke="var(--acc)" strokeWidth="1.5" strokeDasharray="2 7" strokeLinecap="round" />
            <path d="M114 20L148 6L134 34L128 24Z" fill="var(--pri)" />
            <path d="M148 6L128 24L126 33L134 27Z" fill="var(--acc)" />
          </svg>
        </div>
      ))}
    </div>
  )
}