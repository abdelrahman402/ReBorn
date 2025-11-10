import { useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth.tsx'
import Button from './ui/Button.tsx'

export default function Header() {
  const navigate = useNavigate()
  const { user, logout, loading } = useAuth()

  const handleLogout = async () => {
    await logout()
    navigate('/')
  }

  return (
    <header className="flex items-center justify-between py-4 px-6 bg-white shadow-sm">
      <div className="flex items-center space-x-3">
        <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center text-white font-bold">
          RB
        </div>
        <div>
          <h2 className="text-lg font-semibold">Reborn</h2>
          {user && <p className="text-sm text-gray-500">Welcome, {user.fullName || user.username}</p>}
        </div>
      </div>
      <div className="flex items-center space-x-3">
        <input
          type="search"
          placeholder="Search..."
          className="px-3 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary"
          aria-label="Search"
        />
        <Button variant="outline" size="sm" onClick={handleLogout} loading={loading}>
          Logout
        </Button>
      </div>
    </header>
  )
}