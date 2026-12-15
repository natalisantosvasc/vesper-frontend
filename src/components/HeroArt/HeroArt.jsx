import './HeroArt.css'

const stars = [
  [60, 60, 3],
  [280, 40, 2],
  [440, 160, 3],
  [230, 180, 2],
  [80, 190, 2],
  [410, 30, 2],
]

// Ilustração do topo da Início: o mesmo cenário de dia (tela clara, com sol)
// e de noite (tela escura, com a lua e a estrela Vésper, igual à da logo).
function HeroArt({ className }) {
  return (
    <svg
      className={`hero-art ${className}`}
      viewBox="0 0 500 380"
      role="img"
      aria-label="Dois negócios em uma colina, sob o céu"
    >
      <defs>
        <linearGradient id="hero-day" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7C96FF" />
          <stop offset="0.6" stopColor="#C9D5FF" />
          <stop offset="1" stopColor="#FFD3AE" />
        </linearGradient>
        <linearGradient id="hero-night" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1A2444" />
          <stop offset="0.6" stopColor="#3D59FA" />
          <stop offset="1" stopColor="#FFB37A" />
        </linearGradient>
        <linearGradient id="hero-sun" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFF4D6" />
          <stop offset="1" stopColor="#FFC57D" />
        </linearGradient>
        <clipPath id="hero-clip">
          <rect width="500" height="380" rx="24" />
        </clipPath>
      </defs>
      <g clipPath="url(#hero-clip)">
        <g className="hero-art__day">
          <rect width="500" height="380" fill="url(#hero-day)" />
          <circle cx="360" cy="90" r="58" fill="#FFF4D6" opacity="0.25" />
          <circle cx="360" cy="90" r="47" fill="#FFF4D6" opacity="0.35" />
          <circle cx="360" cy="90" r="36" fill="url(#hero-sun)" />
        </g>

        <g className="hero-art__night">
          <rect width="500" height="380" fill="url(#hero-night)" />
          <path d="M352 55A36 36 0 1 0 395 98A32 32 0 0 1 352 55Z" fill="#FFF4D6" />
          <path
            className="hero-art__star"
            d="M160 82Q165 105 188 110Q165 115 160 138Q155 115 132 110Q155 105 160 82Z"
            fill="#fff"
          />
          {stars.map(([cx, cy, r]) => (
            <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={r} fill="#fff" />
          ))}
        </g>

        <path className="hero-art__hill" d="M0 330 Q120 260 240 310 T500 290 L500 380 L0 380 Z" />
        <g className="hero-art__building">
          <rect x="100" y="300" width="70" height="50" />
          <rect x="340" y="290" width="90" height="60" />
        </g>
        <g className="hero-art__window">
          <rect x="115" y="315" width="14" height="14" />
          <rect x="140" y="315" width="14" height="14" />
          <rect x="356" y="306" width="16" height="16" />
          <rect x="394" y="306" width="16" height="16" />
        </g>
      </g>
    </svg>
  )
}

export default HeroArt
