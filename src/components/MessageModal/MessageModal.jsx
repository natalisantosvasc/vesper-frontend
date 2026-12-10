import { useState } from 'react'
import Modal from '../Modal/Modal.jsx'
import { getAudiences, buildMessage, languages, whatsappLink } from '../../utils/messages.js'
import { formatDate, weekdayName } from '../../utils/dates.js'
import Icon from '../Icon/Icon.jsx'
import './MessageModal.css'

// "Criar mensagem": texto pronto para clientes, equipe ou fornecedores.
function MessageModal({ holiday, business, onOpenBusiness, onClose }) {
  const audiences = getAudiences(holiday.kind)
  const [audience, setAudience] = useState(audiences[0].value)
  const [lang, setLang] = useState('pt')
  // Se a pessoa editar o texto, guardamos a versão dela até trocar público/idioma.
  const [edited, setEdited] = useState(null)
  const [copied, setCopied] = useState(false)

  const text = edited ?? buildMessage({ holiday, business, audience, lang })

  function choose(setter, value) {
    setter(value)
    setEdited(null)
    setCopied(false)
  }

  function handleCopy() {
    navigator.clipboard
      .writeText(text)
      .then(() => setCopied(true))
      .catch(() => setCopied(false))
  }

  return (
    <Modal
      title="Criar mensagem"
      subtitle={`${holiday.localName} · ${formatDate(holiday.date)} · ${weekdayName(holiday.date)}`}
      onClose={onClose}
    >
      <div className="message">
        <div className="message__tabs" role="tablist" aria-label="Para quem">
          {audiences.map((item) => (
            <button
              key={item.value}
              type="button"
              role="tab"
              aria-selected={audience === item.value}
              className={
                audience === item.value ? 'message__tab message__tab_active' : 'message__tab'
              }
              onClick={() => choose(setAudience, item.value)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="message__langs" role="group" aria-label="Idioma">
          <span className="message__label">Idioma</span>
          {languages.map((item) => (
            <button
              key={item.value}
              type="button"
              aria-pressed={lang === item.value}
              className={lang === item.value ? 'message__lang message__lang_active' : 'message__lang'}
              onClick={() => choose(setLang, item.value)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <textarea
          className="message__text"
          rows={10}
          value={text}
          onChange={(evt) => {
            setEdited(evt.target.value)
            setCopied(false)
          }}
        />

        <p className="message__hint">
          {business.name ? (
            'O nome e o horário vêm do "Meu negócio". Você pode editar o texto.'
          ) : (
            <>
              Preencha o{' '}
              <button type="button" className="message__link" onClick={onOpenBusiness}>
                Meu negócio
              </button>{' '}
              para a mensagem sair com o nome e o horário certos.
            </>
          )}
        </p>

        <div className="message__buttons">
          <button type="button" className="message__copy" onClick={handleCopy}>
            Copiar texto
          </button>
          <a
            className="message__whatsapp"
            href={whatsappLink(text)}
            target="_blank"
            rel="noopener noreferrer"
          >
            Enviar pelo WhatsApp
          </a>
        </div>

        {copied && (
          <p className="message__copied" role="status">
            <Icon name="check" size={18} /> Texto copiado!
          </p>
        )}
      </div>
    </Modal>
  )
}

export default MessageModal
