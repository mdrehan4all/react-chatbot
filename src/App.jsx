import './App.css'
import Headers from './components/Header'
import Chatbot from './components/Chatbot'
import Footer from './components/Footer'
import Contact from './components/Contact'
import About from './components/About'
import Home from './components/Home'
import { Routes, Route } from 'react-router-dom'

function App() {
  return (
    <div className="app-shell">
      <Headers/>
      
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/chatbot" element={<Chatbot />} />
      </Routes>
    </div>
  )
}

export default App
