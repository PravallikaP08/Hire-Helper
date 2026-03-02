import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/Auth/Login'
import Register from './pages/Auth/Register'
import DashboardLayout from './dashboard/layout/DashboardLayout'
import Feed from './dashboard/pages/Feed'
import MyTasks from './dashboard/pages/MyTasks'
import Requests from './dashboard/pages/Requests'
import MyRequests from './dashboard/pages/MyRequests'
import AddTask from './dashboard/pages/AddTask'
import Settings from './dashboard/pages/Settings'
import './index.css'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<Feed />} />
          <Route path="my-tasks" element={<MyTasks />} />
          <Route path="requests" element={<Requests />} />
          <Route path="my-requests" element={<MyRequests />} />
          <Route path="add-task" element={<AddTask />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Routes>
    </Router>
  )
}

export default App
