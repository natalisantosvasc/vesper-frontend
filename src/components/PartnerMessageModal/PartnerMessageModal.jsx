import { useEffect, useState } from 'react'
import { formatDate } from '../../utils/dates.js'
import { getUpcomingHolidays } from '../../utils/holidaysApi.js'
import { getDefaultStatus, getStatusOptions } from '../../utils/messages.js'
import {
  buildDataMessage,
  buildHolidayMessage,
  buildProposalMessage,
  buildQuoteMessage,
  partnerRoles,
  partnerTopics,
} from '../../utils/partnerMessages.js'
import MessageEditor from '../MessageEditor/MessageEditor.jsx'
import Modal from '../Modal/Modal.jsx'
import OptionGroup from '../OptionGroup/OptionGroup.jsx'
import Preloader from '../Preloader/Preloader.jsx'
import './PartnerMessageModal.css'

// "Criar mensagem" da página Parceiros: o assunto muda conforme o tipo de empresa.
function PartnerMessageModal({ partner, business, onOpenBusiness, onClose }) {
  const [role, setRole] = useState(partnerRoles[0].value)
  const [topic, setTopic] = useState(partnerTopics[role][0].value)
  // próximo feriado do país do negócio, para o aviso
  const [result, setResult] = useState({ status: 'loading', holiday: null })
  const [choice, setChoice] = useState(null) // "Vamos abrir", "Não vamos abrir"...

  useEffect(() => {
    let ignore = false
    getUpcomingHolidays(business.countryCode)
      .then((holidays) => {
        if (ignore) return
        const holiday = holidays.find((item) => !item.isWorkday) ?? null
        setResult({ status: holiday ? 'success' : 'empty', holiday })
      })
      .catch(() => {
        if (!ignore) setResult({ status: 'error', holiday: null })
      })
    return () => {
      ignore = true
    }
  }, [business.countryCode])

  // trocou o tipo de empresa: se o assunto não existir nele, vai para o primeiro
  function handleRoleChange(newRole) {
    const topics = partnerTopics[newRole]
    setRole(newRole)
    if (!topics.some((item) => item.value === topic)) setTopic(topics[0].value)
  }

  const { holiday } = result
  const isHoliday = topic === 'holiday'
  const status = choice ?? (holiday ? getDefaultStatus(holiday, business) : null)

  let text = null
  if (topic === 'quote') text = buildQuoteMessage(partner, business, role)
  if (topic === 'proposal') text = buildProposalMessage(partner, business)
  if (topic === 'data') text = buildDataMessage(partner, business, role)
  if (isHoliday && holiday) text = buildHolidayMessage(partner, business, role, holiday, status)

  return (
    <Modal title="Mensagem para parceiro" subtitle={partner.name} onClose={onClose}>
      <div className="partner-message">
        <OptionGroup label="Para" options={partnerRoles} value={role} onChange={handleRoleChange} />
        <OptionGroup label="Assunto" options={partnerTopics[role]} value={topic} onChange={setTopic} />

        {isHoliday && result.status === 'loading' && <Preloader />}
        {isHoliday && result.status === 'error' && (
          <p className="partner-message__notice">
            Não foi possível buscar o próximo feriado. Verifique sua conexão e tente de novo.
          </p>
        )}
        {isHoliday && result.status === 'empty' && (
          <p className="partner-message__notice">Nenhum feriado encontrado para os próximos meses.</p>
        )}
        {isHoliday && holiday && (
          <>
            <p className="partner-message__holiday">
              Próximo feriado: <strong>{holiday.localName}</strong>, {formatDate(holiday.date)}
            </p>
            <OptionGroup
              label="Nesse dia"
              options={getStatusOptions(holiday)}
              value={status}
              onChange={setChoice}
            />
          </>
        )}

        {text && (
          <MessageEditor
            key={text}
            text={text}
            hasBusinessName={Boolean(business.name)}
            hint="Você pode editar o texto. No WhatsApp, escolha o contato do parceiro."
            onOpenBusiness={onOpenBusiness}
          />
        )}
      </div>
    </Modal>
  )
}

export default PartnerMessageModal
