import { useRef, useState } from 'react'
import { whatsappLink } from '../../utils/messages.js'
import Icon from '../Icon/Icon.jsx'
import './MessageEditor.css'

// Texto pronto que a pessoa pode editar, copiar ou enviar pelo WhatsApp.
// Quem usa passa key={text}: se a mensagem mudar, o editor recomeça com o texto novo.
function MessageEditor({ text, hasBusinessName, hint, onOpenBusiness }) {
  const [value, setValue] = useState(text)
  const [copyStatus, setCopyStatus] = useState('idle') // idle | copied | failed
  const textRef = useRef(null)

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
      .writeText(value)
      .then(() => setCopyStatus('copied'))
      .catch(copyBySelecting)
  }

  return (
    <div className="message-editor">
      <textarea
        ref={textRef}
        className="message-editor__text"
        aria-label="Texto da mensagem"
        rows={10}
        value={value}
        onChange={(evt) => {
          setValue(evt.target.value)
          setCopyStatus('idle')
        }}
      />

      <p className="message-editor__hint">
        {hasBusinessName ? (
          hint
        ) : (
          <>
            Preencha o{' '}
            <button type="button" className="message-editor__link" onClick={onOpenBusiness}>
              Meu negócio
            </button>{' '}
            para a mensagem sair com o nome e o horário certos.
          </>
        )}
      </p>

      <div className="message-editor__buttons">
        <button type="button" className="message-editor__copy" onClick={handleCopy}>
          Copiar texto
        </button>
        <a
          className="message-editor__whatsapp"
          href={whatsappLink(value)}
          target="_blank"
          rel="noopener noreferrer"
        >
          Enviar pelo WhatsApp
        </a>
      </div>

      {copyStatus === 'copied' && (
        <p className="message-editor__copied" role="status">
          <Icon name="check" size={18} /> Texto copiado!
        </p>
      )}
      {copyStatus === 'failed' && (
        <p className="message-editor__copy-error" role="status">
          Não deu para copiar automaticamente. Selecione o texto e copie com Ctrl+C.
        </p>
      )}
    </div>
  )
}

export default MessageEditor
