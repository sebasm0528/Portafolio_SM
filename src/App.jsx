import { BrowserRouter, Routes, Route } from 'react-router'

import Landing from './pages/Landing'
import Login from './pages/login/Login'
import Registro from './pages/registro/Registro'
import Dashboard from './pages/dashboard/Dashboard'


const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/registro" element={<Registro />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
