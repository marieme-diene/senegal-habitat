import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { FiHome, FiMenu, FiX, FiLogOut, FiUser, FiHeart, FiSearch } from 'react-icons/fi'

export default function Navbar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [open, setOpen] = useState(false)

  const handleLogout = () => { logout(); navigate('/') }

  const dashLink = () => {
    if (!user) return '/login'
    if (user.role === 'admin') return '/admin/dashboard'
    if (user.role === 'agent') return '/agent/dashboard'
    return '/client/profil'
  }

  const isActive = (path) => location.pathname === path

  return (
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5">
            <div className="w-9 h-9 bg-primary rounded-xl flex items-center justify-center">
              <FiHome className="text-white text-lg" />
            </div>
            <div>
              <span className="font-display font-bold text-lg text-gray-900">Sénégal</span>
              <span className="font-display font-bold text-lg text-primary"> Habitat</span>
            </div>
          </Link>

          {/* Links desktop */}
          <div className="hidden md:flex items-center gap-6">
            <Link to="/annonces" className={`text-sm font-medium transition-colors ${isActive('/annonces') ? 'text-primary' : 'text-gray-600 hover:text-primary'}`}>
              Annonces
            </Link>
            <Link to="/recherche" className={`text-sm font-medium transition-colors ${isActive('/recherche') ? 'text-primary' : 'text-gray-600 hover:text-primary'}`}>
              Recherche
            </Link>
            <Link to="/contact" className={`text-sm font-medium transition-colors ${isActive('/contact') ? 'text-primary' : 'text-gray-600 hover:text-primary'}`}>
              Contact
            </Link>
          </div>

          {/* Actions */}
          <div className="hidden md:flex items-center gap-3">
            {user ? (
              <>
                {(user.role === 'client') && (
                  <Link to="/client/favoris" className="p-2 text-gray-400 hover:text-primary transition-colors">
                    <FiHeart size={20} />
                  </Link>
                )}
                <Link to={dashLink()} className="btn-outline text-sm py-2">
                  <FiUser size={15} /> {user.nom}
                </Link>
                <button onClick={handleLogout} className="flex items-center gap-1.5 text-sm text-red-500 hover:text-red-700 font-medium transition-colors">
                  <FiLogOut size={15} /> Déconnexion
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn-outline text-sm py-2">Connexion</Link>
                <Link to="/register" className="btn-primary text-sm py-2">Inscription</Link>
              </>
            )}
          </div>

          {/* Hamburger */}
          <button className="md:hidden p-2" onClick={() => setOpen(!open)}>
            {open ? <FiX size={22} /> : <FiMenu size={22} />}
          </button>
        </div>

        {/* Mobile menu */}
        {open && (
          <div className="md:hidden py-4 border-t border-gray-100 flex flex-col gap-3">
            <Link to="/annonces" className="text-sm font-medium text-gray-700 py-1" onClick={() => setOpen(false)}>Annonces</Link>
            <Link to="/recherche" className="text-sm font-medium text-gray-700 py-1" onClick={() => setOpen(false)}>Recherche</Link>
            <Link to="/contact" className="text-sm font-medium text-gray-700 py-1" onClick={() => setOpen(false)}>Contact</Link>
            {user ? (
              <>
                <Link to={dashLink()} className="btn-primary text-center" onClick={() => setOpen(false)}>Mon espace</Link>
                <button onClick={handleLogout} className="text-red-500 text-sm font-medium text-left">Déconnexion</button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn-outline text-center" onClick={() => setOpen(false)}>Connexion</Link>
                <Link to="/register" className="btn-primary text-center" onClick={() => setOpen(false)}>Inscription</Link>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  )
}
