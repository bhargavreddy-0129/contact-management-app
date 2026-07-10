import { useState } from 'react'
import { Link, useNavigate, Navigate } from 'react-router-dom'

function Register() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', password: '' })
  const [err, setErr] = useState('')

  if (localStorage.getItem('isLoggedIn') === 'true') {
    return <Navigate to = "/dashboard" replace />
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setErr('')

    if (form.password.length < 6) {
      setErr('Password needs to be at least 6 characters.')
      return
    }

    localStorage.setItem('user', JSON.stringify(form))
    localStorage.setItem('isLoggedIn', 'true')
    navigate('/dashboard')
  }

  return (
    <div className = "min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className = "w-full max-w-sm bg-white rounded-xl shadow-md p-8">
        <h2 className = "text-2xl font-bold text-center text-gray-800 mb-1">Create account</h2>
        <p className = "text-center text-sm text-gray-500 mb-6">Fill in the details below to get started</p>

        <form onSubmit = {handleSubmit} noValidate>
          <div className = "flex gap-3 mb-4">
            <div className = "flex-1">
              <label htmlFor = "firstName" className = "block text-sm font-medium text-gray-700 mb-1">
                First name
              </label>
              <input
                id = "firstName"
                name = "firstName"
                type = "text"
                required
                value = {form.firstName}
                onChange = {handleChange}
                className = "w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              />
            </div>
            <div className = "flex-1">
              <label htmlFor = "lastName" className = "block text-sm font-medium text-gray-700 mb-1">
                Last name
              </label>
              <input
                id = "lastName"
                name = "lastName"
                type = "text"
                required
                value = {form.lastName}
                onChange = {handleChange}
                className = "w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              />
            </div>
          </div>

          <div className = "mb-4">
            <label htmlFor = "email" className = "block text-sm font-medium text-gray-700 mb-1">
              Email address
            </label>
            <input
              id = "email"
              name = "email"
              type = "email"
              autoComplete = "email"
              required
              value = {form.email}
              onChange = {handleChange}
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
              name = "password"
              type = "password"
              autoComplete = "new-password"
              required
              value = {form.password}
              onChange = {handleChange}
              placeholder = "At least 6 characters"
              className = "w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
            />
          </div>

          {err && <p className = "text-red-500 text-sm mb-3">{err}</p>}

          <button
            type = "submit"
            className = "w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-lg transition-colors mt-1"
          >
            Create Account
          </button>
        </form>

        <p className = "text-center text-sm text-gray-500 mt-5">
          Already have an account?{' '}
          <Link to = "/login" className = "text-blue-600 font-medium hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  )
}

export default Register
