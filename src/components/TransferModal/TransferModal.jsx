import Modal from '../Modal/Modal.jsx'
import DataBackup from '../DataBackup/DataBackup.jsx'
import './TransferModal.css'

// Passo a passo para levar os dados do Vésper para outro aparelho ou navegador.
const steps = [
  {
    title: 'Baixe a cópia neste aparelho',
    text: 'Toque em “Baixar cópia dos meus dados”. Um arquivo chamado “vesper-copia” vai para a pasta de downloads.',
  },
  {
    title: 'Mande o arquivo para o outro aparelho',
    text: 'Envie para você mesmo por e-mail ou WhatsApp, ou salve no Google Drive ou num pendrive.',
  },
  {
    title: 'Restaure no outro aparelho',
    text: 'Abra o Vésper no outro aparelho ou navegador, toque em “Como levar meus dados para outro navegador ou aparelho”, na página inicial, e depois em “Restaurar cópia”. Escolha o arquivo e pronto: o negócio, a equipe e os parceiros aparecem lá.',
  },
]

function TransferModal({ onRestore, onClose }) {
  return (
    <Modal
      title="Levar meus dados para outro navegador ou aparelho"
      subtitle="Por exemplo: do Chrome para o Safari, ou do computador para o celular."
      onClose={onClose}
    >
      <ol className="transfer">
        {steps.map((step, index) => (
          <li key={step.title} className="transfer__step">
            <span className="transfer__number" aria-hidden="true">
              {index + 1}
            </span>
            <div>
              <h3 className="transfer__title">{step.title}</h3>
              <p className="transfer__text">{step.text}</p>
            </div>
          </li>
        ))}
      </ol>

      <DataBackup onRestore={onRestore} isLarge />

      <p className="transfer__tip">
        Dica: baixe uma cópia de vez em quando, pois, se o histórico do navegador for apagado, os dados
        do Vésper somem junto.
      </p>
    </Modal>
  )
}

export default TransferModal
