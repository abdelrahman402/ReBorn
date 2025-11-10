import { Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './hooks/useAuth.tsx'
import ProtectedRoute from './components/ProtectedRoute'
import Login from './pages/Login'
import Home from './pages/Home'
import { ROUTES } from './config/constants'

export default function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path={ROUTES.LOGIN} element={<Login />} />
        
        <Route element={<ProtectedRoute />}>
          <Route path={ROUTES.HOME} element={<Home />} />
        </Route>

        <Route path="*" element={<Navigate to={ROUTES.LOGIN} replace />} />
      </Routes>
    </AuthProvider>
  )
}   