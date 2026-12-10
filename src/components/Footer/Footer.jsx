import './Footer.css'

function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="footer__content">
        <p className="footer__copyright">© {year} Vésper</p>
        <p className="footer__credits">
          Feriados fornecidos pela{' '}
          <a
            className="footer__link"
            href="https://date.nager.at"
            target="_blank"
            rel="noreferrer"
          >
            Nager.Date
          </a>
        </p>
        <ul className="footer__social">
          <li>
            <a
              className="footer__link"
              href="https://github.com/natalisantosvasc"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
          </li>
          {/* LinkedIn e Orbix: a Nátali coloca os links quando tiver */}
        </ul>
      </div>
    </footer>
  )
}

export default Footer
