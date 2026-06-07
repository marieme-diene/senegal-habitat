import { NavLink, useNavigate } from 'react-router-dom'
import { FiHome, FiList, FiCalendar, FiMessageSquare, FiPlus, FiLogOut } from 'react-icons/fi'
import { useAuth } from '../../context/AuthContext'

const links = [
  { to: '/agent/dashboard', icon: FiHome,          label: 'Tableau de bord' },
  { to: '/agent/annonces',  icon: FiList,          label: 'Mes Annonces' },
  { to: '/agent/visites',   icon: FiCalendar,      label: 'Visites' },
  { to: '/agent/messages',  icon: FiMessageSquare, label: 'Messages' },
]

export default function SidebarAgent() {
  const { logout } = useAuth()
  const navigate = useNavigate()

  return (
    <aside className="w-64 min-h-screen bg-white border-r border-gray-100 flex flex-col shadow-sm">
      <div className="p-6 border-b border-gray-100">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 bg-primary rounded-xl flex items-center justify-center">
            <FiHome className="text-white text-lg" />
          </div>
          <div>
            <span className="font-display font-bold text-base text-gray-900">Sénégal</span>
            <span className="font-display font-bold text-base text-primary"> Habitat</span>
          </div>
        </div>
        <p className="text-xs text-gray-400 mt-1 ml-11">Espace Agent</p>
      </div>

      <div className="p-4">
        <NavLink to="/agent/annonces/new"
          className="btn-primary w-full justify-center text-sm py-2.5 mb-4">
          <FiPlus size={16} /> Nouvelle annonce
        </NavLink>
      </div>

      <nav className="flex-1 px-4 flex flex-col gap-1">
        {links.map(({ to, icon: Icon, label }) => (
          <NavLink key={to} to={to}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                isActive
                  ? 'bg-primary text-white shadow-sm'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-primary'
              }`
            }>
            <Icon size={17} />{label}
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-gray-100">
        <button onClick={() => { logout(); navigate('/') }}
          className="flex items-center gap-2 text-sm text-red-500 hover:text-red-700 font-medium w-full px-4 py-2.5 rounded-xl hover:bg-red-50 transition-all">
          <FiLogOut size={16} /> Déconnexion
        </button>
      </div>
    </aside>
  )
}
