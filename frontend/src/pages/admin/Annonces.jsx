import { useState } from 'react'
import SidebarAdmin from '../../components/common/SidebarAdmin'
import { FiSearch, FiCheck, FiX, FiEye, FiTrash2 } from 'react-icons/fi'
import { Link } from 'react-router-dom'

const mockAnnonces = [
  { id:1,  titre:'Villa aux Almadies',        agent:'Amadou Diallo', ville:'Dakar',       type_bien:'Villa',       transaction:'Vente',    prix:450000000, statut:'en_attente', date:'20 mai 2026' },
  { id:2,  titre:'Appartement F3 Plateau',    agent:'Fatou Ndiaye',  ville:'Dakar',       type_bien:'Appartement', transaction:'Location', prix:350000,    statut:'valide',     date:'19 mai 2026' },
  { id:3,  titre:'Terrain a Saly',            agent:'Ibou Niang',    ville:'Mbour',       type_bien:'Terrain',     transaction:'Vente',    prix:25000000,  statut:'valide',     date:'18 mai 2026' },
  { id:4,  titre:'Maison a Saint-Louis',      agent:'Aida Cisse',    ville:'Saint-Louis', type_bien:'Maison',      transaction:'Vente',    prix:45000000,  statut:'refuse',     date:'17 mai 2026' },
  { id:5,  titre:'Bureau aux Almadies',       agent:'Cheikh Mbaye',  ville:'Dakar',       type_bien:'Bureau',      transaction:'Location', prix:800000,    statut:'en_attente', date:'16 mai 2026' },
  { id:6,  titre:'Villa a Saly',              agent:'Amadou Diallo', ville:'Mbour',       type_bien:'Villa',       transaction:'Vente',    prix:350000000, statut:'valide',     date:'15 mai 2026' },
  { id:7,  titre:'Appartement F2 a Mermoz',   agent:'Rokhaya Dieng', ville:'Dakar',       type_bien:'Appartement', transaction:'Location', prix:250000,    statut:'valide',     date:'14 mai 2026' },
  { id:8,  titre:'Terrain a Ziguinchor',      agent:'Moussa Sarr',   ville:'Ziguinchor',  type_bien:'Terrain',     transaction:'Vente',    prix:15000000,  statut:'en_attente', date:'13 mai 2026' },
]

const BADGE = { valide:'badge-green', en_attente:'badge-yellow', refuse:'badge-red' }
const LABEL = { valide:'Valide', en_attente:'En attente', refuse:'Refuse' }

export default function AdminAnnonces() {
  const [annonces, setAnnonces] = useState(mockAnnonces)
  const [search, setSearch]     = useState('')
  const [filtre, setFiltre]     = useState('tous')

  const filtered = annonces.filter(a => {
    const matchFiltre = filtre === 'tous' || a.statut === filtre
    const matchSearch = a.titre.toLowerCase().includes(search.toLowerCase()) ||
                        a.agent.toLowerCase().includes(search.toLowerCase())
    return matchFiltre && matchSearch
  })

  const updateStatut = (id, statut) => setAnnonces(prev => prev.map(a => a.id === id ? {...a, statut} : a))
  const deleteAnnonce = (id) => { if (window.confirm('Supprimer cette annonce ?')) setAnnonces(prev => prev.filter(a => a.id !== id)) }

  const totalValide    = annonces.filter(a => a.statut === 'valide').length
  const totalAttente   = annonces.filter(a => a.statut === 'en_attente').length
  const totalRefuse    = annonces.filter(a => a.statut === 'refuse').length

  return (
    <div className="flex min-h-screen bg-gray-100">
      <SidebarAdmin />
      <main className="flex-1 p-8">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Gestion des Annonces</h1>
          <p className="text-gray-400 text-sm mt-1">{annonces.length} annonces sur la plateforme</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          {[
            { label:'Annonces validees',  val: totalValide,  bg:'bg-green-50',  text:'text-green-600'  },
            { label:'En attente',         val: totalAttente, bg:'bg-yellow-50', text:'text-yellow-600' },
            { label:'Refusees',           val: totalRefuse,  bg:'bg-red-50',    text:'text-red-600'    },
          ].map(s => (
            <div key={s.label} className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 flex items-center gap-4">
              <div className={`w-12 h-12 ${s.bg} ${s.text} rounded-xl flex items-center justify-center text-2xl font-bold`}>{s.val}</div>
              <p className="text-gray-500 font-medium">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Filtres + Recherche */}
        <div className="flex gap-3 mb-5 flex-wrap">
          {[{k:'tous',l:'Toutes'},{k:'en_attente',l:'En attente'},{k:'valide',l:'Validees'},{k:'refuse',l:'Refusees'}].map(f => (
            <button key={f.k} onClick={() => setFiltre(f.k)}
              className={`px-4 py-1.5 rounded-lg text-sm font-medium border transition-all ${
                filtre === f.k ? 'bg-gray-900 text-white border-gray-900' : 'bg-white text-gray-500 border-gray-200 hover:border-gray-900'
              }`}>
              {f.l} <span className="ml-1 opacity-60 text-xs">({f.k === 'tous' ? annonces.length : annonces.filter(a => a.statut === f.k).length})</span>
            </button>
          ))}
          <div className="relative ml-auto">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={15}/>
            <input className="border border-gray-200 rounded-lg pl-9 pr-4 py-2 text-sm focus:outline-none bg-white w-64"
              placeholder="Rechercher annonce ou agent..." value={search} onChange={e => setSearch(e.target.value)}/>
          </div>
        </div>

        {/* Table */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>{['Annonce','Agent','Ville','Type','Prix','Statut','Date','Actions'].map(h => (
                <th key={h} className="text-left py-3 px-4 text-gray-400 font-medium text-xs uppercase">{h}</th>
              ))}</tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr><td colSpan={8} className="text-center py-10 text-gray-400">Aucune annonce trouvee</td></tr>
              ) : filtered.map(a => (
                <tr key={a.id} className="border-b border-gray-50 hover:bg-gray-50">
                  <td className="py-3 px-4 font-semibold text-gray-800 max-w-40 truncate">{a.titre}</td>
                  <td className="py-3 px-4 text-gray-500 text-xs">{a.agent}</td>
                  <td className="py-3 px-4 text-gray-500 text-xs">{a.ville}</td>
                  <td className="py-3 px-4 text-gray-500 text-xs">{a.type_bien}</td>
                  <td className="py-3 px-4 font-semibold text-primary text-xs">{Number(a.prix).toLocaleString()}</td>
                  <td className="py-3 px-4"><span className={BADGE[a.statut]}>{LABEL[a.statut]}</span></td>
                  <td className="py-3 px-4 text-gray-400 text-xs">{a.date}</td>
                  <td className="py-3 px-4">
                    <div className="flex gap-1.5">
                      <Link to={`/annonces/${a.id}`} className="p-1.5 text-gray-400 hover:text-blue-500 hover:bg-blue-50 rounded-lg transition" title="Voir">
                        <FiEye size={14}/>
                      </Link>
                      {a.statut === 'en_attente' && (
                        <>
                          <button onClick={() => updateStatut(a.id, 'valide')}
                            className="p-1.5 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition" title="Valider">
                            <FiCheck size={14}/>
                          </button>
                          <button onClick={() => updateStatut(a.id, 'refuse')}
                            className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition" title="Refuser">
                            <FiX size={14}/>
                          </button>
                        </>
                      )}
                      <button onClick={() => deleteAnnonce(a.id)}
                        className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition" title="Supprimer">
                        <FiTrash2 size={14}/>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  )
}
