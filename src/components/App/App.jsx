import { useState } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Header from '../Header/Header.jsx'
import Main from '../Main/Main.jsx'
import Calendar from '../Calendar/Calendar.jsx'
import Weather from '../Weather/Weather.jsx'
import Suppliers from '../Suppliers/Suppliers.jsx'
import NotFound from '../NotFound/NotFound.jsx'
import Footer from '../Footer/Footer.jsx'
import BusinessModal from '../BusinessModal/BusinessModal.jsx'
import MessageModal from '../MessageModal/MessageModal.jsx'
import TransferModal from '../TransferModal/TransferModal.jsx'
import NewsModal from '../NewsModal/NewsModal.jsx'
import { loadBusiness, saveBusiness } from '../../utils/business.js'
import { BusinessContext } from '../../contexts/BusinessContext.js'
import { loadTeam, saveTeam } from '../../utils/team.js'
import { loadOwnHolidays, saveOwnHolidays } from '../../utils/ownHolidays.js'
import { saveSuppliers } from '../../utils/suppliers.js'
import { countUnseenNews, markNewsAsSeen } from '../../utils/news.js'
import './App.css'

function App() {
  const [business, setBusiness] = useState(loadBusiness)
  const [team, setTeam] = useState(loadTeam)
  const [ownHolidays, setOwnHolidays] = useState(loadOwnHolidays)
  const [isBusinessOpen, setIsBusinessOpen] = useState(false)
  const [isTransferOpen, setIsTransferOpen] = useState(false)
  const [isNewsOpen, setIsNewsOpen] = useState(false)
  const [unseenNews, setUnseenNews] = useState(countUnseenNews)
  // data escolhida para criar mensagem (null = modal fechado)
  const [messageHoliday, setMessageHoliday] = useState(null)

  function handleSaveBusiness(data) {
    saveBusiness(data)
    setBusiness(data)
    setIsBusinessOpen(false)
  }

  // A equipe é salva na hora, a cada pessoa adicionada ou removida
  // (não depende do botão "Salvar" do Meu negócio).
  function handleTeamChange(newTeam) {
    saveTeam(newTeam)
    setTeam(newTeam)
  }

  function handleOwnHolidaysChange(newHolidays) {
    saveOwnHolidays(newHolidays)
    setOwnHolidays(newHolidays)
  }

  // Restaurar cópia: grava tudo e recarrega a página para cada tela ler os dados novos.
  function handleRestore(data) {
    saveBusiness(data.business)
    saveTeam(data.team)
    saveSuppliers(data.suppliers)
    saveOwnHolidays(data.ownHolidays)
    window.location.reload()
  }

  // Abrir o sininho já conta como visto: o número some.
  function openNews() {
    markNewsAsSeen()
    setUnseenNews(0)
    setIsNewsOpen(true)
  }

  function openBusinessFromNews() {
    setIsNewsOpen(false)
    setIsBusinessOpen(true)
  }

  function openBusinessFromMessage() {
    setMessageHoliday(null)
    setIsBusinessOpen(true)
  }

  return (
    <BusinessContext.Provider value={business}>
      <div className="page">
        <Header
          unseenNews={unseenNews}
          onOpenNews={openNews}
          onOpenBusiness={() => setIsBusinessOpen(true)}
        />
        <Routes>
          <Route
            path="/"
            element={
              <Main
                countryCode={business.countryCode}
                team={team}
                ownHolidays={ownHolidays}
                onCreateMessage={setMessageHoliday}
                onOpenBusiness={() => setIsBusinessOpen(true)}
                onOpenTransfer={() => setIsTransferOpen(true)}
              />
            }
          />
          <Route
            path="/calendario"
            element={
              // a key faz o Calendário reabrir no país novo quando ele muda no Meu negócio
              <Calendar
                key={business.countryCode}
                business={business}
                team={team}
                ownHolidays={ownHolidays}
                onOwnHolidaysChange={handleOwnHolidaysChange}
                onCreateMessage={setMessageHoliday}
                onOpenBusiness={() => setIsBusinessOpen(true)}
              />
            }
          />
          <Route path="/clima" element={<Weather key={`${business.countryCode}-${business.state}-${business.city}`} business={business} />} />
          <Route path="/parceiros" element={<Suppliers business={business} onOpenBusiness={() => setIsBusinessOpen(true)} />} />
          {/* endereço antigo continua funcionando */}
          <Route path="/fornecedores" element={<Navigate to="/parceiros" replace />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        <Footer />

        {isBusinessOpen && (
          <BusinessModal
            business={business}
            team={team}
            onSave={handleSaveBusiness}
            onTeamChange={handleTeamChange}
            onRestore={handleRestore}
            onClose={() => setIsBusinessOpen(false)}
          />
        )}

        {isNewsOpen && (
          <NewsModal onOpenBusiness={openBusinessFromNews} onClose={() => setIsNewsOpen(false)} />
        )}

        {isTransferOpen && (
          <TransferModal onRestore={handleRestore} onClose={() => setIsTransferOpen(false)} />
        )}

        {messageHoliday && (
          <MessageModal
            holiday={messageHoliday}
            business={business}
            onOpenBusiness={openBusinessFromMessage}
            onClose={() => setMessageHoliday(null)}
          />
        )}
      </div>
    </BusinessContext.Provider>
  )
}

export default App
