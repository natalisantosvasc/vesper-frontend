import { useState } from 'react'
import { formatCnpj, getCompany, isValidCnpj } from '../../utils/cnpjApi.js'
import { loadSuppliers, saveSuppliers } from '../../utils/suppliers.js'
import { formatDate } from '../../utils/dates.js'
import Preloader from '../Preloader/Preloader.jsx'
import Icon from '../Icon/Icon.jsx'
import PartnerMessageModal from '../PartnerMessageModal/PartnerMessageModal.jsx'
import './Suppliers.css'

const errors = {
  invalid: 'Esse CNPJ não é válido. Confira os números e letras.',
  'not-found': 'Não encontramos esse CNPJ na Receita Federal.',
  network: 'Não foi possível consultar agora. Verifique sua conexão e tente de novo.',
}

// Página Parceiros: consulta o CNPJ, guarda os parceiros e cria mensagens para eles.
function Suppliers({ business, onOpenBusiness }) {
  const [cnpj, setCnpj] = useState('')
  const [status, setStatus] = useState('idle') // idle | loading | success | error
  const [company, setCompany] = useState(null)
  const [error, setError] = useState(null)
  const [suppliers, setSuppliers] = useState(loadSuppliers)
  // parceiro escolhido para criar mensagem (null = janela fechada)
  const [messagePartner, setMessagePartner] = useState(null)

  function updateSuppliers(list) {
    setSuppliers(list)
    saveSuppliers(list)
  }

  function handleSubmit(evt) {
    evt.preventDefault()
    if (!isValidCnpj(cnpj)) {
      setStatus('error')
      setError('invalid')
      return
    }
    setStatus('loading')
    getCompany(cnpj)
      .then((data) => {
        setCompany(data)
        setStatus('success')
      })
      .catch((err) => {
        setError(errors[err.message] ? err.message : 'network')
        setStatus('error')
      })
  }

  const isSaved = company && suppliers.some((item) => item.cnpj === company.cnpj)

  return (
    <main className="suppliers">
      <h1 className="suppliers__title">Parceiros</h1>
      <p className="suppliers__subtitle">
        Fornecedores, prestadores de serviço e outras empresas: consulte o CNPJ e veja se a
        empresa está ativa antes de fechar negócio
      </p>

      <form className="suppliers__search" onSubmit={handleSubmit} role="search" noValidate>
        <label className="visually-hidden" htmlFor="supplier-cnpj">
          CNPJ
        </label>
        <input
          id="supplier-cnpj"
          className="suppliers__input"
          value={cnpj}
          onChange={(evt) => {
            setCnpj(formatCnpj(evt.target.value))
            setCompany(null)
            setStatus('idle')
          }}
          readOnly={status === 'loading'}
          placeholder="00.000.000/0000-00"
          autoCapitalize="characters"
          autoComplete="off"
          required
        />
        <button type="submit" className="suppliers__button" disabled={status === 'loading'}>
          Consultar
        </button>
      </form>

      {status === 'loading' && <Preloader />}

      {status === 'error' && <p className="suppliers__error">{errors[error]}</p>}

      {status === 'success' && company && (
        <article className="company">
          <div className="company__header">
            <div>
              <h2 className="company__name">{company.tradeName || company.name}</h2>
              {company.tradeName && <p className="company__legal">{company.name}</p>}
            </div>
            <span
              className={company.isActive ? 'company__status' : 'company__status company__status_off'}
            >
              {company.isActive ? (
                <>
                  <Icon name="check" size={16} /> Ativa
                </>
              ) : (
                company.status
              )}
            </span>
          </div>

          <dl className="company__data">
            <div className="company__item">
              <dt className="company__label">CNPJ</dt>
              <dd className="company__value">{company.cnpj}</dd>
            </div>
            <div className="company__item">
              <dt className="company__label">Aberta em</dt>
              <dd className="company__value">
                {company.openedAt ? formatDate(company.openedAt) : '—'}
              </dd>
            </div>
            <div className="company__item">
              <dt className="company__label">Cidade</dt>
              <dd className="company__value">{company.city || '—'}</dd>
            </div>
            <div className="company__item">
              <dt className="company__label">Telefone</dt>
              <dd className="company__value">{company.phone || '—'}</dd>
            </div>
            <div className="company__item company__item_wide">
              <dt className="company__label">Atividade principal</dt>
              <dd className="company__value">{company.activity || '—'}</dd>
            </div>
          </dl>

          {!company.isActive && (
            <p className="company__warning">
              Atenção: essa empresa não está ativa na Receita Federal. Confirme antes de fechar
              negócio.
            </p>
          )}

          <div className="company__actions">
            <button
              type="button"
              className="company__save"
              disabled={isSaved}
              onClick={() =>
                updateSuppliers([
                  ...suppliers,
                  {
                    cnpj: company.cnpj,
                    name: company.tradeName || company.name,
                    isActive: company.isActive,
                    status: company.status,
                  },
                ])
              }
            >
              {isSaved ? (
                <>
                  <Icon name="check" size={18} /> Salvo nos seus parceiros
                </>
              ) : (
                'Salvar parceiro'
              )}
            </button>
            {company.isActive && (
              <button
                type="button"
                className="company__message"
                onClick={() =>
                  setMessagePartner({ cnpj: company.cnpj, name: company.tradeName || company.name })
                }
              >
                Criar mensagem
              </button>
            )}
          </div>
        </article>
      )}

      <section className="suppliers__saved">
        <h2 className="suppliers__saved-title">Meus parceiros</h2>
        {suppliers.length === 0 ? (
          <p className="suppliers__empty">
            Nenhum parceiro salvo ainda. Consulte um CNPJ e clique em “Salvar parceiro”.
          </p>
        ) : (
          <ul className="suppliers__list">
            {suppliers.map((item) => (
              <li key={item.cnpj} className="suppliers__item">
                <div className="suppliers__info">
                  <p className="suppliers__name">{item.name}</p>
                  <p className="suppliers__cnpj">{item.cnpj}</p>
                </div>
                <span
                  className={
                    item.isActive ? 'company__status' : 'company__status company__status_off'
                  }
                >
                  {item.isActive ? 'Ativa' : item.status}
                </span>
                {item.isActive && (
                  <button
                    type="button"
                    className="suppliers__message"
                    aria-label={`Criar mensagem para ${item.name}`}
                    onClick={() => setMessagePartner(item)}
                  >
                    Criar mensagem
                  </button>
                )}
                <button
                  type="button"
                  className="suppliers__remove"
                  aria-label={`Remover ${item.name}`}
                  onClick={() =>
                    updateSuppliers(suppliers.filter((saved) => saved.cnpj !== item.cnpj))
                  }
                >
                  <Icon name="close" size={18} />
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>

      <p className="suppliers__credits">
        Dados da Receita Federal pela{' '}
        <a href="https://brasilapi.com.br" target="_blank" rel="noreferrer">
          BrasilAPI
        </a>
      </p>

      {messagePartner && (
        <PartnerMessageModal
          partner={messagePartner}
          business={business}
          onOpenBusiness={() => {
            setMessagePartner(null)
            onOpenBusiness()
          }}
          onClose={() => setMessagePartner(null)}
        />
      )}
    </main>
  )
}

export default Suppliers
