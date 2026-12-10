// Ilustração do topo da Início: céu de fim de tarde com a estrela Vésper.
function HeroArt({ className }) {
  const stars = [
    [60, 60, 3], [280, 40, 2], [440, 160, 3], [230, 180, 2], [80, 190, 2], [410, 30, 2],
  ]
  return (
    <svg className={className} viewBox="0 0 500 380" role="img" aria-label="Céu de fim de tarde com a estrela Vésper">
      <defs>
        <linearGradient id="hero-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1A2444" />
          <stop offset="0.6" stopColor="#3D59FA" />
          <stop offset="1" stopColor="#FFB37A" />
        </linearGradient>
        <clipPath id="hero-clip">
          <rect width="500" height="380" rx="24" />
        </clipPath>
      </defs>
      <g clipPath="url(#hero-clip)">
        <rect width="500" height="380" fill="url(#hero-sky)" />
        <circle cx="360" cy="90" r="36" fill="#FFF4D6" />
        <path className="hero-art__star" d="M160 70 L170 100 L200 110 L170 120 L160 150 L150 120 L120 110 L150 100 Z" fill="#fff" />
        {stars.map(([cx, cy, r]) => (
          <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={r} fill="#fff" />
        ))}
        <path d="M0 330 Q120 260 240 310 T500 290 L500 380 L0 380 Z" fill="#1A2444" />
        <rect x="100" y="300" width="70" height="50" fill="#2B3A6B" />
        <rect x="115" y="315" width="14" height="14" fill="#FFD27A" />
        <rect x="140" y="315" width="14" height="14" fill="#FFD27A" />
        <rect x="340" y="290" width="90" height="60" fill="#2B3A6B" />
        <rect x="356" y="306" width="16" height="16" fill="#FFD27A" />
        <rect x="394" y="306" width="16" height="16" fill="#FFD27A" />
      </g>
    </svg>
  )
}

export default HeroArt
