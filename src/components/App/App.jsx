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
import './App.css'

function App() {
  const [business, setBusiness] = useState(loadBusiness)
  const [isBusinessOpen, setIsBusinessOpen] = useState(false)
  // data escolhida para criar mensagem (null = modal fechado)
  const [messageHoliday, setMessageHoliday] = useState(null)

  function handleSaveBusiness(data) {
    saveBusiness(data)
    setBusiness(data)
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
            <Main countryCode={business.countryCode} onCreateMessage={setMessageHoliday} />
          }
        />
        <Route path="/calendario" element={<Calendar onCreateMessage={setMessageHoliday} />} />
        <Route
          path="/clima"
          element={
            <ComingSoon
              title="Clima"
              text="Em breve: a previsão da semana com dicas para o seu negócio."
            />
          }
        />
        <Route
          path="/fornecedores"
          element={
            <ComingSoon
              title="Fornecedores"
              text="Em breve: seus fornecedores e os prazos de entrega antes de cada feriado."
            />
          }
        />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />

      {isBusinessOpen && (
        <BusinessModal
          business={business}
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
