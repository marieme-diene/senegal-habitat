import { NavLink, useNavigate } from 'react-router-dom'
import { FiHome, FiUsers, FiList, FiBarChart2, FiLogOut } from 'react-icons/fi'
import { useAuth } from '../../context/AuthContext'

const links = [
  { to: '/admin/dashboard', icon: FiHome,     label: 'Tableau de bord' },
  { to: '/admin/users',     icon: FiUsers,    label: 'Utilisateurs' },
  { to: '/admin/annonces',  icon: FiList,     label: 'Annonces' },
  { to: '/admin/stats',     icon: FiBarChart2,label: 'Statistiques' },
]

export default function SidebarAdmin() {
  const { logout } = useAuth()
  const navigate = useNavigate()

  return (
    <aside className="w-64 min-h-screen bg-gray-900 flex flex-col">
      <div className="p-6 border-b border-gray-700">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 bg-primary rounded-xl flex items-center justify-center">
            <FiHome className="text-white text-lg" />
          </div>
          <div>
            <span className="font-display font-bold text-base text-white">Sénégal</span>
            <span className="font-display font-bold text-base text-primary-light"> Habitat</span>
          </div>
        </div>
        <p className="text-xs text-gray-500 mt-1 ml-11">Administration</p>
      </div>

      <nav className="flex-1 p-4 flex flex-col gap-1">
        {links.map(({ to, icon: Icon, label }) => (
          <NavLink key={to} to={to}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                isActive
                  ? 'bg-primary text-white'
                  : 'text-gray-400 hover:bg-gray-800 hover:text-white'
              }`
            }>
            <Icon size={17} />{label}
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-gray-700">
        <button onClick={() => { logout(); navigate('/') }}
          className="flex items-center gap-2 text-sm text-gray-400 hover:text-red-400 font-medium w-full px-4 py-2.5 rounded-xl hover:bg-gray-800 transition-all">
          <FiLogOut size={16} /> Déconnexion
        </button>
      </div>
    </aside>
  )
}
