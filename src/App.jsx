
import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './App.css'

import Home from './Pages/Home'
import CreateInvitation from './Pages/CreateInvitation'
import MyInvitations from './Pages/MyInvitations'

import Navbar from './Components/Navbar'
import Footer from './Components/Footer'

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/create" element={<CreateInvitation />} />
        <Route path="/my-invitations" element={<MyInvitations />} />
        <Route path="/edit/:id" element={<CreateInvitation />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  )
}

export default App
