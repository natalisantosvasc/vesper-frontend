import { useRef, useState } from 'react'
import Modal from '../Modal/Modal.jsx'
import {
  getAudiences,
  getStatusOptions,
  getDefaultStatus,
  languageForCountry,
  buildMessage,
  languages,
  whatsappLink,
} from '../../utils/messages.js'
import { formatDate, weekdayName } from '../../utils/dates.js'
import { getHoursForDate } from '../../utils/hours.js'
import Icon from '../Icon/Icon.jsx'
import './MessageModal.css'

// "Criar mensagem": texto pronto para clientes, equipe ou fornecedores.
function MessageModal({ holiday, business, onOpenBusiness, onClose }) {
  const audiences = getAudiences(holiday.kind)
  const [audience, setAudience] = useState(audiences[0].value)
  const statusOptions = getStatusOptions(holiday)
  const [status, setStatus] = useState(() => getDefaultStatus(holiday, business))
  const [lang, setLang] = useState(() => languageForCountry(business.countryCode))
  // horário daquele dia: começa com o do "Meu negócio" (semana, fim de semana
  // ou feriado), mas dá para mudar só nesta mensagem
  const [hours, setHours] = useState(() => getHoursForDate(holiday, business))
  // Se a pessoa editar o texto, guardamos a versão dela até trocar público/idioma.
  const [edited, setEdited] = useState(null)
  const [copyStatus, setCopyStatus] = useState('idle') // idle | copied | failed
  const textRef = useRef(null)

  const text = edited ?? buildMessage({ holiday, business, audience, lang, status, hours })

  function choose(setter, value) {
    setter(value)
    setEdited(null)
    setCopyStatus('idle')
  }

  // Plano B para navegadores que não deixam usar a área de transferência moderna:
  // seleciona o texto da caixa e copia do jeito antigo.
  function copyBySelecting() {
    textRef.current.select()
    const ok = document.execCommand('copy')
    setCopyStatus(ok ? 'copied' : 'failed')
  }

  function handleCopy() {
    if (!navigator.clipboard) {
      copyBySelecting()
      return
    }
    navigator.clipboard
      .writeText(text)
      .then(() => setCopyStatus('copied'))
      .catch(copyBySelecting)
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

        <div className="message__langs" role="group" aria-label="Nesse dia">
          <span className="message__label">Nesse dia</span>
          {statusOptions.map((item) => (
            <button
              key={item.value}
              type="button"
              aria-pressed={status === item.value}
              className={
                status === item.value ? 'message__lang message__lang_active' : 'message__lang'
              }
              onClick={() => choose(setStatus, item.value)}
            >
              {item.label}
            </button>
          ))}
        </div>

        {status === 'open' && holiday.kind !== 'birthday' && (
          <div className="message__hours">
            <span className="message__label">Horário</span>
            <label className="message__time">
              <span className="visually-hidden">Abre às</span>
              <input
                className="message__time-input"
                type="time"
                value={hours.opensAt}
                onChange={(evt) => choose(setHours, { ...hours, opensAt: evt.target.value })}
                required
              />
            </label>
            <span className="message__hours-sep">às</span>
            <label className="message__time">
              <span className="visually-hidden">Fecha às</span>
              <input
                className="message__time-input"
                type="time"
                value={hours.closesAt}
                onChange={(evt) => choose(setHours, { ...hours, closesAt: evt.target.value })}
                required
              />
            </label>
          </div>
        )}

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
          ref={textRef}
          className="message__text"
          rows={10}
          value={text}
          onChange={(evt) => {
            setEdited(evt.target.value)
            setCopyStatus('idle')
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

        {copyStatus === 'copied' && (
          <p className="message__copied" role="status">
            <Icon name="check" size={18} /> Texto copiado!
          </p>
        )}
        {copyStatus === 'failed' && (
          <p className="message__copy-error" role="status">
            Não deu para copiar automaticamente. Selecione o texto e copie com Ctrl+C.
          </p>
        )}
      </div>
    </Modal>
  )
}

export default MessageModal
