import { Routes, Route } from 'react-router-dom'
import Header from '../Header/Header.jsx'
import Main from '../Main/Main.jsx'
import Calendar from '../Calendar/Calendar.jsx'
import NotFound from '../NotFound/NotFound.jsx'
import Footer from '../Footer/Footer.jsx'
import './App.css'

function App() {
  return (
    <div className="page">
      <Header />
      <Routes>
        <Route path="/" element={<Main />} />
        <Route path="/calendario" element={<Calendar />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </div>
  )
}

export default App
