import { createPortal } from 'react-dom'
import Modal from '../Modal/Modal.jsx'
import { downloadTemplate, templateRows } from '../../utils/team.js'
import './TemplateModal.css'

const [header, ...examples] = templateRows

// "Visualizar modelo de planilha": mostra como preencher antes de baixar.
// Abre por cima do "Meu negócio", por isso vai direto no body (portal).
function TemplateModal({ onClose }) {
  return createPortal(
    <Modal
      title="Modelo de planilha"
      subtitle="Sua planilha de aniversários precisa ficar assim:"
      onClose={onClose}
    >
      <div className="template">
        <table className="template__table">
          <thead>
            <tr>
              {header.map((cell) => (
                <th key={cell} className="template__cell template__cell_header" scope="col">
                  {cell}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {examples.map((row) => (
              <tr key={row.join()}>
                {row.map((cell) => (
                  <td key={cell} className="template__cell">
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>

        <button type="button" className="template__download" onClick={downloadTemplate}>
          Baixar modelo de planilha
        </button>

        <ol className="template__steps">
          <li>Baixe o modelo e abra no Excel ou no Google Planilhas.</li>
          <li>Troque os exemplos pela sua equipe: uma pessoa por linha, com a data em dia/mês.</li>
          <li>
            Salve no formato <strong>CSV</strong>, volte aqui e toque em “Enviar planilha”.
          </li>
        </ol>
      </div>
    </Modal>,
    document.body,
  )
}

export default TemplateModal
