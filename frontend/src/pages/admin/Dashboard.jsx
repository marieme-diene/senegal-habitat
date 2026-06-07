import SidebarAdmin from '../../components/common/SidebarAdmin'
import { FiUsers, FiHome, FiCheckCircle, FiTrendingUp, FiEye, FiAlertCircle } from 'react-icons/fi'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line, CartesianGrid } from 'recharts'

const stats = [
  { label:'Utilisateurs',       val:'1 240', icon: FiUsers,       bg:'bg-blue-50',   text:'text-blue-600',  trend:'+12%' },
  { label:'Annonces actives',   val:'486',   icon: FiHome,        bg:'bg-green-50',  text:'text-green-600', trend:'+8%'  },
  { label:'Validees ce mois',   val:'64',    icon: FiCheckCircle, bg:'bg-emerald-50',text:'text-emerald-600',trend:'+15%'},
  { label:'En attente',         val:'23',    icon: FiAlertCircle, bg:'bg-amber-50',  text:'text-amber-600', trend:''     },
]

const annoncesData = [
  { mois:'Jan', annonces:42 }, { mois:'Fev', annonces:58 }, { mois:'Mar', annonces:75 },
  { mois:'Avr', annonces:91 }, { mois:'Mai', annonces:110 },{ mois:'Jun', annonces:98 },
]

const usersData = [
  { mois:'Jan', clients:80, agents:12 }, { mois:'Fev', clients:120, agents:18 },
  { mois:'Mar', clients:180, agents:25 },{ mois:'Avr', clients:240, agents:30 },
  { mois:'Mai', clients:310, agents:38 },{ mois:'Jun', clients:390, agents:45 },
]

const annoncesRecentes = [
  { id:1, titre:'Villa aux Almadies',     agent:'Amadou Diallo', ville:'Dakar', statut:'en_attente', date:'20 mai 2026' },
  { id:2, titre:'Appartement a Mermoz',   agent:'Fatou Ndiaye',  ville:'Dakar', statut:'valide',     date:'19 mai 2026' },
  { id:3, titre:'Terrain a Saly',         agent:'Ibou Niang',    ville:'Mbour', statut:'valide',     date:'18 mai 2026' },
  { id:4, titre:'Maison a Saint-Louis',   agent:'Aida Cisse',    ville:'Saint-Louis', statut:'refuse', date:'17 mai 2026' },
]

const BADGE = { valide:'badge-green', en_attente:'badge-yellow', refuse:'badge-red' }
const LABEL = { valide:'Valide', en_attente:'En attente', refuse:'Refuse' }

export default function AdminDashboard() {
  return (
    <div className="flex min-h-screen bg-gray-100">
      <SidebarAdmin />
      <main className="flex-1 p-8">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Tableau de bord</h1>
          <p className="text-gray-400 text-sm mt-1">Vue globale de la plateforme Senegal Habitat</p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
          {stats.map(s => (
            <div key={s.label} className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-3">
                <div className={`w-10 h-10 ${s.bg} ${s.text} rounded-lg flex items-center justify-center`}>
                  <s.icon size={18}/>
                </div>
                {s.trend && <span className="text-xs text-green-600 font-semibold bg-green-50 px-2 py-0.5 rounded-full">{s.trend}</span>}
              </div>
              <p className="text-2xl font-bold text-gray-900">{s.val}</p>
              <p className="text-xs text-gray-400 mt-0.5">{s.label}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <h3 className="font-bold text-gray-900 mb-4">Annonces par mois</h3>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={annoncesData}>
                <XAxis dataKey="mois" tick={{ fontSize: 12 }}/>
                <YAxis tick={{ fontSize: 12 }}/>
                <Tooltip/>
                <Bar dataKey="annonces" fill="#16a34a" radius={[4,4,0,0]}/>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <h3 className="font-bold text-gray-900 mb-4">Evolution utilisateurs</h3>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={usersData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0"/>
                <XAxis dataKey="mois" tick={{ fontSize: 12 }}/>
                <YAxis tick={{ fontSize: 12 }}/>
                <Tooltip/>
                <Line type="monotone" dataKey="clients" stroke="#16a34a" strokeWidth={2} dot={false}/>
                <Line type="monotone" dataKey="agents"  stroke="#f59e0b" strokeWidth={2} dot={false}/>
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h3 className="font-bold text-gray-900 mb-5">Annonces recentes</h3>
          <table className="w-full text-sm">
            <thead><tr className="border-b border-gray-100">
              {['Annonce','Agent','Ville','Statut','Date'].map(h => (
                <th key={h} className="text-left py-2 px-3 text-gray-400 font-medium text-xs uppercase">{h}</th>
              ))}
            </tr></thead>
            <tbody>
              {annoncesRecentes.map(a => (
                <tr key={a.id} className="border-b border-gray-50 hover:bg-gray-50">
                  <td className="py-3 px-3 font-medium text-gray-800">{a.titre}</td>
                  <td className="py-3 px-3 text-gray-500 text-xs">{a.agent}</td>
                  <td className="py-3 px-3 text-gray-500 text-xs">{a.ville}</td>
                  <td className="py-3 px-3"><span className={BADGE[a.statut]}>{LABEL[a.statut]}</span></td>
                  <td className="py-3 px-3 text-gray-400 text-xs">{a.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  )
}
