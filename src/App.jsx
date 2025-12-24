import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Dashboard from './pages/Dashboard.jsx'
import ResumeBuilder from './pages/ResumeBuilder.jsx'
import Preview from './pages/Preview.jsx'
import Layout from './pages/Layout.jsx'
import { login, setLoading } from './app/features/authSlice'
import { useDispatch } from 'react-redux'
import { useEffect } from 'react'
import api from './configs/api.js'
import { Toaster } from 'react-hot-toast'

const App = () => {
  const dispatch = useDispatch()

  const getUserData = async () => {
    const token = localStorage.getItem('token')
    try {
      if (token) {
        const { data } = await api.get('/api/users/data', { headers: { Authorization: token } })
        if (data.user) {
          dispatch(login({ token, user: data.user }))
        }
      }
    } catch (error) {
      console.log(error.message)
    } finally {
      dispatch(setLoading(false)) // Always set loading to false
    }
  }

  useEffect(() => {
    getUserData()
  }, [])

  return (
    <>
      <Toaster /> {/* Add this for toast notifications */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/app" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="builder/:resumeId" element={<ResumeBuilder />} />
        </Route>
        <Route path="/view/:resumeId" element={<Preview />} />
      </Routes>
    </>
  )
}

export default App