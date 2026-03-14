import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import { Routes, Route } from 'react-router-dom'
import Products from './pages/Products'
import Photos from './pages/Photos'
import Contact from './pages/Contact'
import ChatBot from './components/ChatBot'

function App() {
  return (
    <>
      <Navbar />
      <ChatBot />
      <Routes>
  <Route path="/" element={<Hero />} />
  <Route path="/products" element={<Products />} />
  <Route path="/photos" element={<Photos />} />
  <Route path="/contact" element={<Contact />} />
</Routes>

    </>
  )
}

export default App
