import { NavLink, Outlet, useNavigate, Navigate } from 'react-router-dom'
import { useState } from 'react'

const navLinks = [
  { path: '/dashboard', label: 'Dashboard' },
  { path: '/contacts', label: 'Contacts' },
  { path: '/charts', label: 'Charts' },
  { path: '/maps', label: 'Maps' },
]

function navLinkClass({ isActive }: { isActive: boolean }) {
  return `block px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
    isActive ? 'bg-blue-600 text-white' : 'text-gray-600 hover:bg-gray-100'
  }`
}

function Layout() {
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)

  if (localStorage.getItem('isLoggedIn') !== 'true') {
    return <Navigate to = "/login" replace />
  }

  function logout() {
    localStorage.removeItem('isLoggedIn')
    navigate('/login')
  }

  return (
    <div className = "flex h-screen overflow-hidden bg-gray-100">
      {}
      {menuOpen && (
        <div
          className = "fixed inset-0 z-20 bg-black/30 md:hidden"
          onClick = {() => setMenuOpen(false)}
        />
      )}

      {}
      <aside
        className = {`
          fixed inset-y-0 left-0 z-30 w-60 bg-white border-r border-gray-200 flex flex-col
          transition-transform duration-200
          ${menuOpen ? 'translate-x-0' : '-translate-x-full'}
          md:static md:translate-x-0
        `}
      >
        <div className = "px-5 py-5 border-b border-gray-100">
          <span className = "text-xl font-bold text-blue-600">ContactApp</span>
        </div>

        <nav className = "flex-1 px-3 py-4 space-y-0.5">
          {navLinks.map(link => (
            <NavLink
              key = {link.path}
              to = {link.path}
              className = {navLinkClass}
              onClick = {() => setMenuOpen(false)}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className = "px-3 py-4 border-t border-gray-100">
          <button
            onClick = {logout}
            className = "w-full text-left px-4 py-2.5 rounded-lg text-sm font-medium text-red-500 hover:bg-red-50 transition-colors"
          >
            Logout
          </button>
        </div>
      </aside>

      {}
      <div className = "flex-1 flex flex-col min-w-0 overflow-hidden">
        {}
        <header className = "md:hidden bg-white border-b border-gray-200 px-4 py-3 flex items-center gap-3">
          <button
            onClick = {() => setMenuOpen(true)}
            className = "text-gray-500 hover:text-gray-800"
            aria-label = "Open navigation"
          >
            <svg className = "w-5 h-5" fill = "none" stroke = "currentColor" viewBox = "0 0 24 24">
              <path strokeLinecap = "round" strokeLinejoin = "round" strokeWidth = {2} d = "M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
          <span className = "font-bold text-blue-600 text-sm">ContactApp</span>
        </header>

        <main className = "flex-1 overflow-y-auto p-5 md:p-7">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default Layout
