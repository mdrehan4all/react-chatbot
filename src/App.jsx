import './App.css'
import Headers from './components/Header'
import Chatbot from './components/Chatbot'
import Footer from './components/Footer'
import Contact from './components/Contact'

function App() {
  return (
    <div className="app-shell">
      <Headers/>
      <h1>Homepage</h1>
      <Chatbot/>
      <Contact/>
      <Footer/>
    </div>
  )
}

export default App
