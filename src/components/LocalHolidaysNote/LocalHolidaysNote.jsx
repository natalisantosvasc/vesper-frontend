import { useState } from 'react'
import Icon from '../Icon/Icon.jsx'
import './LocalHolidaysNote.css'

// De onde vêm os feriados da cidade, para a pessoa saber o quanto pode confiar.
function getText(business, city) {
  const place = `${business.city}, ${business.state}`
  if (city.status === 'loading') return `Buscando os feriados de ${place}…`
  if (city.status === 'error') return `Não foi possível carregar os feriados de ${place} agora.`
  if (city.data?.official) {
    return `Feriados de ${place}. As datas podem mudar: confira no site da prefeitura.`
  }
  if (city.data?.holidays.length > 0) {
    return `Feriados de ${place}. Pode faltar algum: confira no site da prefeitura.`
  }
  return `Ainda não temos os feriados municipais de ${place}: confira no site da prefeitura e adicione aqui.`
}

// Aviso do Calendário: pede a cidade ou mostra de qual cidade são os feriados.
function LocalHolidaysNote({ business, city, onOpenBusiness, onOpenCityHolidays }) {
  const hasCity = city.status !== 'none'
  const [isHelpOpen, setIsHelpOpen] = useState(false)

  return (
    <div className={hasCity ? 'local-note local-note_stacked' : 'local-note local-note_highlight'}>
      <p className="local-note__text">
        <Icon name="pin" size={18} className="local-note__icon" />
        {hasCity
          ? getText(business, city)
          : 'Cadastre sua cidade para ver também os feriados municipais e estaduais.'}
      </p>
      <div className="local-note__actions">
        {hasCity && (
          <button
            type="button"
            className="local-note__help-button"
            aria-label="Para que serve o botão Adicionar feriado?"
            title="Para que serve?"
            aria-expanded={isHelpOpen}
            onClick={() => setIsHelpOpen(!isHelpOpen)}
          >
            <Icon name="help" size={18} />
          </button>
        )}
        <button
          type="button"
          className="local-note__button"
          onClick={hasCity ? onOpenCityHolidays : onOpenBusiness}
        >
          {hasCity ? 'Adicionar feriado' : 'Cadastrar cidade'}
        </button>
      </div>
      {hasCity && isHelpOpen && (
        <p className="local-note__help">
          <strong>Para que serve?</strong> Cada cidade tem os seus feriados, e algum pode faltar na
          nossa lista. Se faltar, adicione aqui: ele entra no seu calendário todo ano e já vem com
          as mensagens prontas. Só você vê. Para aniversários da equipe, use o Meu negócio.
        </p>
      )}
    </div>
  )
}

export default LocalHolidaysNote
