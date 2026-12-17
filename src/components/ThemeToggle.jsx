export default function ThemeToggle({ theme, setTheme }) {
  const dark = theme === 'dark'
  const t = 'transform 0.7s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.5s'

  return (
    <button
      onClick={() => setTheme(dark ? 'light' : 'dark')}
      aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
      className="theme-fab fixed z-40 w-14 h-14 rounded-full border border-line glass shadow-xl flex items-center justify-center"
      style={{ right: '1.25rem', bottom: 'calc(1.25rem + env(safe-area-inset-bottom, 0px))' }}
    >
      <svg viewBox="0 0 32 32" className="w-8 h-8" fill="none">
        <defs>
          <linearGradient id="sunmoon" x1="6" y1="6" x2="26" y2="26" gradientUnits="userSpaceOnUse">
            <stop offset="0" style={{ stopColor: 'var(--pri)' }} />
            <stop offset="1" style={{ stopColor: 'var(--acc)' }} />
          </linearGradient>
          <mask id="moon-mask">
            <rect width="32" height="32" fill="white" />
            {/* دايرة بتقص الجرم فتطلع هلال، وبتبعد لما نرجع للشمس */}
            <circle cx="21" cy="11" r="8" fill="black"
              style={{ transform: dark ? 'translate(0,0)' : 'translate(16px,-16px)', transition: t }} />
          </mask>
        </defs>

        {/* الأشعة */}
        <g
          stroke="url(#sunmoon)" strokeWidth="2" strokeLinecap="round"
          style={{
            transformOrigin: '16px 16px',
            transform: dark ? 'rotate(90deg) scale(0.2)' : 'rotate(0) scale(1)',
            opacity: dark ? 0 : 1,
            transition: t,
          }}
        >
          {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
            <line key={a} x1="16" y1="2.5" x2="16" y2="5.5" transform={`rotate(${a} 16 16)`} />
          ))}
        </g>

        {/* الجرم: شمس أو هلال */}
        <circle cx="16" cy="16" r="7.5" fill="url(#sunmoon)" mask="url(#moon-mask)"
          style={{ transformOrigin: '16px 16px', transform: dark ? 'rotate(-20deg) scale(1.15)' : 'rotate(0) scale(1)', transition: t }} />

        {/* نجمتين صغيرين في الدارك */}
        <g fill="var(--acc)" style={{ opacity: dark ? 1 : 0, transform: dark ? 'scale(1)' : 'scale(0.3)', transformOrigin: '16px 16px', transition: t }}>
          <path className="twinkle" d="M26 3Q26.5 5.5 29 6Q26.5 6.5 26 9Q25.5 6.5 23 6Q25.5 5.5 26 3Z" />
          <path className="twinkle d2" d="M5 22Q5.3 23.6 7 24Q5.3 24.4 5 26Q4.7 24.4 3 24Q4.7 23.6 5 22Z" />
        </g>
      </svg>
    </button>
  )
}