import Icon from '../Icon/Icon.jsx'
import { ALVA_FEEDBACK_URL, ALVA_URL } from '../../utils/constants.js'
import './AlvaInvite.css'

const links = [
  { label: 'Dar minha opinião', url: ALVA_FEEDBACK_URL },
  { label: 'Conheça o Alva', url: ALVA_URL },
]

// Convite para opinar sobre o Vésper pelo Alva (os links não levam nenhum dado da pessoa).
// Enquanto faltar algum link, aparece só no ambiente de desenvolvimento, nunca no site.
function AlvaInvite() {
  if (!import.meta.env.DEV && !(ALVA_FEEDBACK_URL && ALVA_URL)) return null

  return (
    <div className="alva">
      <h3 className="alva__title">O que você achou do Vésper?</h3>
      <p className="alva__text">
        Conte como foi usar o Vésper e o que pode melhorar. A sua opinião chega pelo Alva, que
        também pode ajudar a sua empresa a ouvir os clientes e acompanhar as melhorias.
      </p>
      <div className="alva__links">
        {links.map((link) => (
          <a
            key={link.label}
            className="alva__link"
            href={link.url || undefined}
            target="_blank"
            rel="noreferrer"
          >
            {link.label} <Icon name="arrow" size={18} />
          </a>
        ))}
      </div>
    </div>
  )
}

export default AlvaInvite
