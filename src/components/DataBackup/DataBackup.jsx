import { useState } from 'react'
import { downloadBackup, parseBackup } from '../../utils/backup.js'
import Icon from '../Icon/Icon.jsx'
import { MAX_FILE_SIZE } from '../../utils/constants.js'
import './DataBackup.css'

// Aviso de privacidade + baixar/restaurar a cópia dos dados.
function DataBackup({ onRestore, isLarge = false }) {
  const [message, setMessage] = useState('')

  function handleFile(evt) {
    const file = evt.target.files[0]
    evt.target.value = '' // permite escolher o mesmo arquivo de novo
    if (!file) return
    if (file.size > MAX_FILE_SIZE) {
      setMessage('Esse arquivo não é uma cópia do Vésper.')
      return
    }
    file
      .text()
      .then((json) => {
        let data
        try {
          data = parseBackup(json)
        } catch {
          setMessage('Esse arquivo não é uma cópia do Vésper.')
          return
        }
        const ok = window.confirm(
          `Restaurar a cópia? Ela tem ${data.team.length} pessoa(s) e ${data.suppliers.length} parceiro(s) e vai substituir os dados atuais deste navegador.`,
        )
        if (ok) onRestore(data)
      })
      .catch(() => setMessage('Não foi possível ler esse arquivo.'))
  }

  return (
    <div className={isLarge ? 'backup backup_large' : 'backup'}>
      {!isLarge && (
        <p className="backup__privacy">
          <Icon name="lock" size={18} /> Seus dados ficam salvos só neste navegador. Para fazer as
          consultas, só a cidade (clima) e o CNPJ digitado são enviados.
        </p>
      )}
      <div className="backup__actions">
        <button type="button" className="backup__button" onClick={downloadBackup}>
          Baixar cópia dos meus dados
        </button>
        <label className="backup__button">
          Restaurar cópia
          <input
            className="backup__file"
            type="file"
            accept=".json,application/json"
            onChange={handleFile}
          />
        </label>
      </div>
      {message && (
        <p className="backup__message" role="status">
          {message}
        </p>
      )}
    </div>
  )
}

export default DataBackup
