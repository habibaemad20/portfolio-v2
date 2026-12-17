export default function Logo({ className = 'w-10 h-10' }) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none" role="img" aria-label="H">
      {/* الساقين */}
      <g strokeWidth="7" strokeLinecap="round" stroke="var(--pri)">
        <path className="draw" pathLength="1" d="M13.5 12.5V35.5" />
        <path className="draw d2" pathLength="1" d="M34.5 22.5V35.5" />
      </g>
      {/* العارضة: موجة بحر */}
      <path className="draw d3" pathLength="1" stroke="var(--acc)" strokeWidth="4.5" strokeLinecap="round" d="M13.5 27C19.5 19 26 35 34.5 26" />
      {/* شمس فوق الساق اليمين */}
      <circle className="sun" cx="34.5" cy="11.5" r="4.6" fill="var(--acc)" />
    </svg>
  )
}