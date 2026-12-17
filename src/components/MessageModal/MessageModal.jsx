import { useState } from 'react'
import Modal from '../Modal/Modal.jsx'
import { languageForCountry } from '../../utils/languages.js'
import {
  getAudiences,
  getStatusOptions,
  getDefaultStatus,
  buildMessage,
  languages,
} from '../../utils/messages.js'
import { formatDate, weekdayName } from '../../utils/dates.js'
import { getHoursForDate } from '../../utils/hours.js'
import MessageEditor from '../MessageEditor/MessageEditor.jsx'
import OptionGroup from '../OptionGroup/OptionGroup.jsx'
import './MessageModal.css'

// "Criar mensagem": texto pronto para clientes, equipe ou fornecedores.
function MessageModal({ holiday, business, onOpenBusiness, onClose }) {
  const audiences = getAudiences(holiday.kind)
  const [audience, setAudience] = useState(audiences[0].value)
  const statusOptions = getStatusOptions(holiday, business)
  const [status, setStatus] = useState(() => getDefaultStatus(holiday, business))
  const [lang, setLang] = useState(() => languageForCountry(business.countryCode))
  // horário daquele dia: começa com o do "Meu negócio" (semana, fim de semana
  // ou feriado), mas dá para mudar só nesta mensagem
  const [hours, setHours] = useState(() => getHoursForDate(holiday, business))

  const text = buildMessage({ holiday, business, audience, lang, status, hours })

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
              onClick={() => setAudience(item.value)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <OptionGroup label="Nesse dia" options={statusOptions} value={status} onChange={setStatus} />

        {status === 'open' && holiday.kind !== 'birthday' && (
          <div className="message__hours">
            <span className="message__label">Horário</span>
            <label className="message__time">
              <span className="visually-hidden">Abre às</span>
              <input
                className="message__time-input"
                type="time"
                value={hours.opensAt}
                onChange={(evt) => setHours({ ...hours, opensAt: evt.target.value })}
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
                onChange={(evt) => setHours({ ...hours, closesAt: evt.target.value })}
                required
              />
            </label>
          </div>
        )}

        <OptionGroup label="Idioma" options={languages} value={lang} onChange={setLang} />

        <MessageEditor
          key={text}
          text={text}
          hasBusinessName={Boolean(business.name)}
          hint='O nome e o horário vêm do "Meu negócio". Você pode editar o texto.'
          onOpenBusiness={onOpenBusiness}
        />
      </div>
    </Modal>
  )
}

export default MessageModal
