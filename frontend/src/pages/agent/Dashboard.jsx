import SidebarAgent from '../../components/common/SidebarAgent'
import { useAuth } from '../../context/AuthContext'
import { Link } from 'react-router-dom'
import { FiHome, FiEye, FiCalendar, FiMessageSquare, FiPlus } from 'react-icons/fi'

const stats = [
  { label:'Annonces actives',   val:'8',   icon: FiHome,          bg:'bg-green-50',  text:'text-green-600'  },
  { label:'Vues ce mois',       val:'342', icon: FiEye,           bg:'bg-blue-50',   text:'text-blue-600'   },
  { label:'Visites planifiees', val:'5',   icon: FiCalendar,      bg:'bg-amber-50',  text:'text-amber-600'  },
  { label:'Messages recus',     val:'12',  icon: FiMessageSquare, bg:'bg-purple-50', text:'text-purple-600' },
]

const recentBiens = [
  { id:1, titre:'Villa aux Almadies',     prix:450000000, transaction:'Vente',    statut:'valide',     vues:89 },
  { id:2, titre:'Appartement F3 Plateau', prix:350000,    transaction:'Location', statut:'valide',     vues:67 },
  { id:3, titre:'Terrain a Saly',         prix:25000000,  transaction:'Vente',    statut:'en_attente', vues:23 },
  { id:4, titre:'Bureau Almadies',        prix:800000,    transaction:'Location', statut:'valide',     vues:45 },
]

const BADGE = { valide:'badge-green', en_attente:'badge-yellow', refuse:'badge-red' }
const LABEL = { valide:'Valide', en_attente:'En attente', refuse:'Refuse' }

export default function AgentDashboard() {
  const { user } = useAuth()
  return (
    <div className="flex min-h-screen bg-gray-50">
      <SidebarAgent />
      <main className="flex-1 p-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Bonjour, {user?.nom}</h1>
            <p className="text-gray-400 text-sm mt-1">Voici un apercu de votre activite</p>
          </div>
          <Link to="/agent/annonces/new" className="btn-primary"><FiPlus size={16}/> Nouvelle annonce</Link>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
          {stats.map(s => (
            <div key={s.label} className="card flex items-center gap-4">
              <div className={`w-12 h-12 ${s.bg} ${s.text} rounded-xl flex items-center justify-center`}>
                <s.icon size={22}/>
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">{s.val}</p>
                <p className="text-xs text-gray-400 mt-0.5">{s.label}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="card">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-bold text-gray-900">Mes annonces recentes</h2>
            <Link to="/agent/annonces" className="text-primary text-sm font-medium hover:underline">Voir tout</Link>
          </div>
          <table className="w-full text-sm">
            <thead><tr className="border-b border-gray-100">
              {['Annonce','Type','Prix','Statut','Vues'].map(h => (
                <th key={h} className="text-left py-3 px-3 text-gray-400 font-medium text-xs uppercase">{h}</th>
              ))}
            </tr></thead>
            <tbody>
              {recentBiens.map(b => (
                <tr key={b.id} className="border-b border-gray-50 hover:bg-gray-50">
                  <td className="py-3 px-3 font-medium text-gray-800">{b.titre}</td>
                  <td className="py-3 px-3"><span className={b.transaction === 'Vente' ? 'badge-orange' : 'badge-blue'}>{b.transaction}</span></td>
                  <td className="py-3 px-3 font-semibold text-primary text-xs">{Number(b.prix).toLocaleString()} FCFA</td>
                  <td className="py-3 px-3"><span className={BADGE[b.statut]}>{LABEL[b.statut]}</span></td>
                  <td className="py-3 px-3 text-gray-500 flex items-center gap-1"><FiEye size={13}/> {b.vues}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  )
}
