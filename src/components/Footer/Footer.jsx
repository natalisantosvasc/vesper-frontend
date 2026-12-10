import './Footer.css'

const sources = [
  { name: 'Nager.Date', url: 'https://date.nager.at' },
  { name: 'Open-Meteo', url: 'https://open-meteo.com' },
  { name: 'BrasilAPI', url: 'https://brasilapi.com.br' },
]

function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="footer__content">
        <p className="footer__copyright">© {year} Vésper</p>
        {/* fontes de todos os dados do site, num lugar só */}
        <p className="footer__credits">
          Dados de{' '}
          {sources.map((source, index) => (
            <span key={source.name}>
              <a className="footer__link" href={source.url} target="_blank" rel="noreferrer">
                {source.name}
              </a>
              {index < sources.length - 2 && ', '}
              {index === sources.length - 2 && ' e '}
            </span>
          ))}
        </p>
      </div>
    </footer>
  )
}

export default Footer
