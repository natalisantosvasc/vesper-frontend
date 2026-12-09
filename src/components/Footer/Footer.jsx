import './Footer.css'

function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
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
    </footer>
  )
}

export default Footer
