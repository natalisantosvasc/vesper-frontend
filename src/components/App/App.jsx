import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Header from '../Header/Header.jsx'
import Main from '../Main/Main.jsx'
import Calendar from '../Calendar/Calendar.jsx'
import ComingSoon from '../ComingSoon/ComingSoon.jsx'
import NotFound from '../NotFound/NotFound.jsx'
import Footer from '../Footer/Footer.jsx'
import BusinessModal from '../BusinessModal/BusinessModal.jsx'
import MessageModal from '../MessageModal/MessageModal.jsx'
import { loadBusiness, saveBusiness } from '../../utils/business.js'
import { loadTeam, saveTeam } from '../../utils/team.js'
import './App.css'

function App() {
  const [business, setBusiness] = useState(loadBusiness)
  const [team, setTeam] = useState(loadTeam)
  const [isBusinessOpen, setIsBusinessOpen] = useState(false)
  // data escolhida para criar mensagem (null = modal fechado)
  const [messageHoliday, setMessageHoliday] = useState(null)

  function handleSaveBusiness(data, newTeam) {
    saveBusiness(data)
    saveTeam(newTeam)
    setBusiness(data)
    setTeam(newTeam)
    setIsBusinessOpen(false)
  }

  function openBusinessFromMessage() {
    setMessageHoliday(null)
    setIsBusinessOpen(true)
  }

  return (
    <div className="page">
      <Header onOpenBusiness={() => setIsBusinessOpen(true)} />
      <Routes>
        <Route
          path="/"
          element={
            <Main
              countryCode={business.countryCode}
              team={team}
              onCreateMessage={setMessageHoliday}
              onOpenBusiness={() => setIsBusinessOpen(true)}
            />
          }
        />
        <Route
          path="/calendario"
          element={
            <Calendar
              team={team}
              onCreateMessage={setMessageHoliday}
              onOpenBusiness={() => setIsBusinessOpen(true)}
            />
          }
        />
        <Route
          path="/clima"
          element={
            <ComingSoon
              icon="🌦️"
              title="Clima"
              text="A previsão do tempo da semana na sua cidade, com dicas para o seu negócio."
            />
          }
        />
        <Route
          path="/fornecedores"
          element={
            <ComingSoon
              icon="📦"
              title="Fornecedores"
              text="Consulte o CNPJ dos seus fornecedores e veja se a empresa está ativa antes de fechar negócio."
            />
          }
        />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />

      {isBusinessOpen && (
        <BusinessModal
          business={business}
          team={team}
          onSave={handleSaveBusiness}
          onClose={() => setIsBusinessOpen(false)}
        />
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
  )
}

export default App
