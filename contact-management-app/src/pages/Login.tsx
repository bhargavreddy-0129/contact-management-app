import { useState } from 'react'
import { Link, useNavigate, Navigate } from 'react-router-dom'

function Login() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [err, setErr] = useState('')

  if (localStorage.getItem('isLoggedIn') === 'true') {
    return <Navigate to = "/dashboard" replace />
  }

  function handleLogin(e: React.FormEvent) {
    e.preventDefault()
    setErr('')

    const raw = localStorage.getItem('user')
    if (!raw) {
      setErr('No account found. Please register first.')
      return
    }

    const saved = JSON.parse(raw) as { email: string; password: string }
    if (saved.email !== email || saved.password !== password) {
      setErr('Incorrect email or password.')
      return
    }

    localStorage.setItem('isLoggedIn', 'true')
    navigate('/dashboard')
  }

  return (
    <div className = "min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className = "w-full max-w-sm bg-white rounded-xl shadow-md p-8">
        <h2 className = "text-2xl font-bold text-center text-gray-800 mb-1">Welcome back</h2>
        <p className = "text-center text-sm text-gray-500 mb-6">Sign in to your account</p>

        <form onSubmit = {handleLogin} noValidate>
          <div className = "mb-4">
            <label htmlFor = "email" className = "block text-sm font-medium text-gray-700 mb-1">
              Email address
            </label>
            <input
              id = "email"
              type = "email"
              autoComplete = "email"
              required
              value = {email}
              onChange = {e => setEmail(e.target.value)}
              placeholder = "you@example.com"
              className = "w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
            />
          </div>

          <div className = "mb-4">
            <label htmlFor = "password" className = "block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <input
              id = "password"
              type = "password"
              autoComplete = "current-password"
              required
              value = {password}
              onChange = {e => setPassword(e.target.value)}
              placeholder = "Enter your password"
              className = "w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
            />
          </div>

          {err && <p className = "text-red-500 text-sm mb-3">{err}</p>}

          <button
            type = "submit"
            className = "w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-lg transition-colors mt-1"
          >
            Sign In
          </button>
        </form>

        <p className = "text-center text-sm text-gray-500 mt-5">
          Don&apos;t have an account?{' '}
          <Link to = "/register" className = "text-blue-600 font-medium hover:underline">
            Register here
          </Link>
        </p>
      </div>
    </div>
  )
}

export default Login
