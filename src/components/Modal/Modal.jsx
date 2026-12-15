import { useEffect, useRef } from 'react'
import Icon from '../Icon/Icon.jsx'
import './Modal.css'

// Janela modal genérica: fecha no X, no Esc e ao clicar fora.
function Modal({ title, subtitle, onClose, children }) {
  const modalRef = useRef(null)

  useEffect(() => {
    function handleEsc(evt) {
      if (evt.key !== 'Escape') return
      // com duas janelas abertas, o Esc fecha só a que está por cima
      const openModals = document.querySelectorAll('.modal')
      if (openModals[openModals.length - 1] !== modalRef.current) return
      evt.stopImmediatePropagation()
      onClose()
    }
    document.addEventListener('keydown', handleEsc)
    return () => document.removeEventListener('keydown', handleEsc)
  }, [onClose])

  function handleOverlayClick(evt) {
    if (evt.target === evt.currentTarget) onClose()
  }

  return (
    <div className="modal" ref={modalRef} onMouseDown={handleOverlayClick}>
      <div className="modal__container" role="dialog" aria-modal="true" aria-label={title}>
        <button type="button" className="modal__close" aria-label="Fechar" onClick={onClose}>
          <Icon name="close" />
        </button>
        <h2 className="modal__title">{title}</h2>
        {subtitle && <p className="modal__subtitle">{subtitle}</p>}
        {children}
      </div>
    </div>
  )
}

export default Modal
