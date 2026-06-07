import SidebarAdmin from '../../components/common/SidebarAdmin'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line, CartesianGrid, PieChart, Pie, Cell, Legend } from 'recharts'

const mensuelData = [
  { mois:'Jan', ventes:12, locations:28, visites:45 },
  { mois:'Fev', ventes:18, locations:35, visites:62 },
  { mois:'Mar', ventes:22, locations:42, visites:78 },
  { mois:'Avr', ventes:28, locations:38, visites:91 },
  { mois:'Mai', ventes:35, locations:55, visites:110},
  { mois:'Jun', ventes:30, locations:48, visites:98 },
]

const typesBiens = [
  { name:'Villa',       value:85,  color:'#16a34a' },
  { name:'Appartement', value:142, color:'#0ea5e9' },
  { name:'Maison',      value:98,  color:'#f59e0b' },
  { name:'Terrain',     value:76,  color:'#8b5cf6' },
  { name:'Bureau',      value:45,  color:'#ef4444' },
  { name:'Boutique',    value:32,  color:'#ec4899' },
]

const villesData = [
  { ville:'Dakar',       annonces:320 },
  { ville:'Thies',       annonces:85  },
  { ville:'Mbour',       annonces:72  },
  { ville:'Saint-Louis', annonces:48  },
  { ville:'Kaolack',     annonces:38  },
  { ville:'Ziguinchor',  annonces:25  },
]

const kpis = [
  { label:'Total annonces',      val:'588',    trend:'+18%', color:'text-green-600' },
  { label:'Ventes ce mois',      val:'35',     trend:'+25%', color:'text-blue-600'  },
  { label:'Locations ce mois',   val:'55',     trend:'+12%', color:'text-amber-600' },
  { label:'Visites effectuees',  val:'110',    trend:'+8%',  color:'text-purple-600'},
  { label:'Nouveaux agents',     val:'12',     trend:'+4',   color:'text-green-600' },
  { label:'Nouveaux clients',    val:'89',     trend:'+32%', color:'text-blue-600'  },
]

export default function AdminStats() {
  return (
    <div className="flex min-h-screen bg-gray-100">
      <SidebarAdmin />
      <main className="flex-1 p-8">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Statistiques</h1>
          <p className="text-gray-400 text-sm mt-1">Analyse complète de la plateforme</p>
        </div>

        {/* KPIs */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {kpis.map(k => (
            <div key={k.label} className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between">
                <p className="text-xs text-gray-400 font-medium uppercase">{k.label}</p>
                <span className={`text-xs font-bold ${k.color}`}>{k.trend}</span>
              </div>
              <p className="text-3xl font-bold text-gray-900 mt-2">{k.val}</p>
            </div>
          ))}
        </div>

        {/* Graphiques */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <h3 className="font-bold text-gray-900 mb-4">Ventes et Locations par mois</h3>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={mensuelData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0"/>
                <XAxis dataKey="mois" tick={{ fontSize: 12 }}/>
                <YAxis tick={{ fontSize: 12 }}/>
                <Tooltip/>
                <Legend/>
                <Bar dataKey="ventes"    name="Ventes"    fill="#16a34a" radius={[4,4,0,0]}/>
                <Bar dataKey="locations" name="Locations" fill="#0ea5e9" radius={[4,4,0,0]}/>
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <h3 className="font-bold text-gray-900 mb-4">Visites par mois</h3>
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={mensuelData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0"/>
                <XAxis dataKey="mois" tick={{ fontSize: 12 }}/>
                <YAxis tick={{ fontSize: 12 }}/>
                <Tooltip/>
                <Line type="monotone" dataKey="visites" name="Visites" stroke="#8b5cf6" strokeWidth={2.5} dot={{ fill:'#8b5cf6', r:4 }}/>
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <h3 className="font-bold text-gray-900 mb-4">Repartition par type de bien</h3>
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie data={typesBiens} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label={({name, percent}) => `${name} ${(percent*100).toFixed(0)}%`}>
                  {typesBiens.map((entry, i) => <Cell key={i} fill={entry.color}/>)}
                </Pie>
                <Tooltip/>
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <h3 className="font-bold text-gray-900 mb-4">Annonces par ville</h3>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={villesData} layout="vertical">
                <XAxis type="number" tick={{ fontSize: 11 }}/>
                <YAxis dataKey="ville" type="category" tick={{ fontSize: 11 }} width={80}/>
                <Tooltip/>
                <Bar dataKey="annonces" name="Annonces" fill="#16a34a" radius={[0,4,4,0]}/>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </main>
    </div>
  )
}
