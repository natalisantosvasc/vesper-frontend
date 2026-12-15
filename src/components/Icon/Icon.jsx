// Ícones do Vésper em SVG, com traço fino e cantos arredondados.
// Pegam a cor do texto em volta (currentColor), então no CSS basta mudar o "color".
import './Icon.css'

const cloudLow = 'M7 18.5a4.5 4.5 0 1 1 .9-8.9A6 6 0 0 1 19 11.5a3.5 3.5 0 0 1-.5 7Z'
const cloudHigh = 'M7 14.5a4.5 4.5 0 1 1 .9-8.9A6 6 0 0 1 19 7.5a3.5 3.5 0 0 1-.5 7Z'

const icons = {
  calendar: ['M3.5 6.5a2 2 0 0 1 2-2h13a2 2 0 0 1 2 2v12.5a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2Z', 'M3.5 9.5h17', 'M8 2.5v4', 'M16 2.5v4'],
  bag: ['M5 8h14l-1 12a1.5 1.5 0 0 1-1.5 1.4h-9A1.5 1.5 0 0 1 6 20Z', 'M9 10.5V7a3 3 0 0 1 6 0v3.5'],
  // emenda: dois dias do calendário ligados
  bridge: [
    'M3.5 6.5a2 2 0 0 1 2-2h13a2 2 0 0 1 2 2v12.5a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2Z',
    'M3.5 9.5h17',
    'M8 2.5v4',
    'M16 2.5v4',
    'M9.5 15h5',
    'M8 13.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3Z',
    'M16 13.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3Z',
  ],
  gift: ['M3.5 9a1 1 0 0 1 1-1h15a1 1 0 0 1 1 1v2.5a1 1 0 0 1-1 1h-15a1 1 0 0 1-1-1Z', 'M5 12.5V20a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-7.5', 'M12 8v13', 'M12 8C10.5 5 7 4.5 7 6.8 7 8 9 8 12 8Zm0 0c1.5-3 5-3.5 5-1.2C17 8 15 8 12 8Z'],
  sun: ['M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z', 'M12 2.5v2', 'M12 19.5v2', 'M4.6 4.6 6 6', 'M18 18l1.4 1.4', 'M2.5 12h2', 'M19.5 12h2', 'M4.6 19.4 6 18', 'M18 6l1.4-1.4'],
  'cloud-sun': ['M8 2.5v1.5', 'M3.2 5.2l1 1', 'M2 10h1.5', 'M5.2 12.3A3.5 3.5 0 0 1 11.6 7', 'M9 20.5a3.5 3.5 0 1 1 .7-6.9A4.7 4.7 0 0 1 18.5 15a2.8 2.8 0 0 1-.4 5.5Z'],
  cloud: [cloudLow],
  fog: [cloudHigh, 'M5 18h14', 'M8 21h8'],
  drizzle: [cloudHigh, 'M8 18v.5', 'M12 18v.5', 'M16 18v.5', 'M10 21v.5', 'M14 21v.5'],
  rain: [cloudHigh, 'M8 17.5l-1 3', 'M12 17.5l-1 3', 'M16 17.5l-1 3'],
  snow: [cloudHigh, 'M8 18.5h.01', 'M12 18.5h.01', 'M16 18.5h.01', 'M10 21.5h.01', 'M14 21.5h.01'],
  storm: [cloudHigh, 'M12.5 15.5 10.5 19h3l-2 3.5'],
  droplet: ['M12 3s6 6.4 6 11a6 6 0 0 1-12 0c0-4.6 6-11 6-11Z'],
  flame: ['M12 3c.8 3 5 5.2 5 10a5 5 0 0 1-10 0c0-2.4 1.3-4 2.5-5 .2 1.7 1 2.6 2.4 3-.6-3-.4-5.6.1-8Z'],
  snowflake: [
    'M12 2.5L12 21.5',
    'M3.77 7.25L20.23 16.75',
    'M3.77 16.75L20.23 7.25',
    'M10.16 3.96L12 5.8L13.84 3.96',
    'M4.12 9.57L6.63 8.9L5.96 6.39',
    'M5.96 17.61L6.63 15.1L4.12 14.43',
    'M13.84 20.04L12 18.2L10.16 20.04',
    'M19.88 14.43L17.37 15.1L18.04 17.61',
    'M18.04 6.39L17.37 8.9L19.88 9.57',
  ],
  bell: ['M6 10a6 6 0 0 1 12 0c0 5 2 6.5 2 6.5H4S6 15 6 10Z', 'M10 19.5a2.2 2.2 0 0 0 4 0'],
  lock: ['M5 12a1.5 1.5 0 0 1 1.5-1.5h11A1.5 1.5 0 0 1 19 12v7.5a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 5 19.5Z', 'M8 10.5V7.5a4 4 0 0 1 8 0v3'],
  globe: ['M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z', 'M3 12h18', 'M12 3c2.5 2.5 3.8 5.5 3.8 9s-1.3 6.5-3.8 9c-2.5-2.5-3.8-5.5-3.8-9S9.5 5.5 12 3Z'],
  'chevron-down': ['M6 9l6 6 6-6'],
  pin: ['M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Z', 'M12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z'],
  help: ['M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z', 'M9.5 9.5a2.5 2.5 0 1 1 3.6 2.2c-.7.4-1.1.9-1.1 1.8', 'M12 16.5h.01'],
  check: ['M5 12.5l4.5 4.5L19 7.5'],
  close: ['M6 6l12 12', 'M18 6 6 18'],
  menu: ['M4 7h16', 'M4 12h16', 'M4 17h16'],
  arrow: ['M5 12h14', 'M13 6l6 6-6 6'],
}

// A estrela do logo é preenchida (as outras são só traço).
const star = 'M12 2c.6 5.2 2.8 7.4 8 8-5.2.6-7.4 2.8-8 8-.6-5.2-2.8-7.4-8-8 5.2-.6 7.4-2.8 8-8Z'

function Icon({ name, size = 24, className, label }) {
  const classes = className ? `icon ${className}` : 'icon'
  const a11y = label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true }

  if (name === 'star') {
    return (
      <svg className={classes} width={size} height={size} viewBox="0 0 24 24" fill="currentColor" {...a11y}>
        <path d={star} />
      </svg>
    )
  }

  return (
    <svg
      className={classes}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...a11y}
    >
      {(icons[name] ?? []).map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  )
}

export default Icon
