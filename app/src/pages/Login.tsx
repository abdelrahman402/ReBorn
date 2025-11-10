import { useState, FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth.tsx'
import { handleApiError } from '../services/api'
import { ROUTES } from '../config/constants'
import bakeryHero from '../assets/bakery-hero.svg'
import logo from '../assets/logo.svg'
import frame424 from '../assets/Frame 424.svg'
import lockIcon from '../assets/Lock.svg'

export default function Login() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()
  const { login, loading } = useAuth()

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setError('')

    if (!username || !password) {
      setError('Username and password are required')
      return
    }

    try {
      await login(username, password)
      navigate(ROUTES.HOME)
    } catch (err) {
      setError(handleApiError(err))
    }
  }

  return (
    <div className="h-screen flex overflow-hidden">
      {/* Left Side - Bakery Image + Logo */}
      <div className="hidden lg:flex lg:w-1/2 bg-accent flex-col justify-between p-12 m-4 rounded-2xl">
        {/* Hero Image */}
        <div className="flex-1 flex items-center justify-center">
          <img
            src={bakeryHero}
            alt="Artisans of bread"
            className="w-full h-auto max-h-[400px] object-cover rounded-2xl shadow-lg"
          />
        </div>

        {/* Logo */}
        <div className="flex items-center justify-center mt-8">
          <div className="text-center">
            <img 
              src={logo} 
              alt="KKP Bakery Logo" 
              className="w-48 h-48 mx-auto"
            />
          </div>
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="flex-1 flex items-center justify-center p-8 m-4 bg-white rounded-2xl">
        <div className="w-full max-w-md">
          <div className="text-center mb-10">
            <h1 className="text-5xl font-bold text-text-primary mb-3">
              Welcome to KKP
            </h1>
            <p className="text-lg text-text-secondary">Enter your details</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Username Input */}
            <div className="relative">
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Username"
                className="input-field pr-28"
                required
              />
              <button
                type="button"
                className="absolute right-4 top-1/2 -translate-y-1/2 hover:opacity-70 transition-opacity"
                onClick={() => {/* Add your action here */}}
              >
                <img src={frame424} alt="Submit" className="w-24 h-auto" />
              </button>
            </div>

            {/* Password Input */}
            <div className="relative">
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                className="input-field pr-28"
                required
              />
              <div className="absolute right-4 top-1/2 -translate-y-1/2">
                <img src={lockIcon} alt="Lock" className="w-24 h-auto" />
              </div>
            </div>

            {error && (
              <div className="bg-red-50 border-2 border-red-300 text-red-700 px-4 py-3 rounded-input text-sm">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full text-lg disabled:opacity-60"
            >
              {loading ? 'Logging in...' : 'Login'}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}