import { Route, Routes } from 'react-router-dom'
import { Home } from './pages/Home'
import { Login } from './pages/Login'
import { Register } from './pages/Register'
import { ForgotPassword } from './pages/ForgotPassword'
import { VerifyAccount } from './pages/VerifyAccount'
import { ResetPassword } from './pages/ResetPassword'
import { Dashboard } from './pages/Dashboard'
import { UserDashboard } from './pages/UserDashboard'
import { AdminDashboard } from './pages/AdminDashboard'
import { UserManagement } from './pages/UserManagement'

function App () {
  return (
    <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/login' element={<Login />} />
      <Route path='/register' element={<Register />} />
      <Route path='/verify-account' element={<VerifyAccount />} />
      <Route path='/forgot-password' element={<ForgotPassword />} />
      <Route path='/reset-password' element={<ResetPassword />} />
      <Route path='/dashboard' element={<Dashboard />} />
      <Route path='/user-dashboard' element={<UserDashboard />} />
      <Route path='/admin-dashboard' element={<AdminDashboard />} />
      <Route path='/user-management' element={<UserManagement />} />
      <Route path='*' element={<div>404 Not Found</div>} />
    </Routes>
  )
}

export default App
