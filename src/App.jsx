import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/Auth/Login'
import Register from './pages/Auth/Register'
import './index.css'
import Forgot from './pages/Auth/Forgot'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/forgot" element={<Forgot />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<div style={{ padding: '2rem', textAlign: 'center' }}>Dashboard (Coming Soon)</div>} />
      </Routes>
    </Router>
  )
}

export default App
