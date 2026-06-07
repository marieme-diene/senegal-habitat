import { useState } from 'react'
import SidebarAgent from '../../components/common/SidebarAgent'
import { Link } from 'react-router-dom'
import { FiPlus, FiEdit2, FiTrash2, FiEye, FiSearch } from 'react-icons/fi'

const mockAnnonces = [
  { id:1, titre:'Villa aux Almadies',      prix:450000000, ville:'Dakar', type_bien:'Villa',       transaction:'Vente',    statut:'valide',     vues:89, created:'01 mai 2026' },
  { id:2, titre:'Appartement F3 Plateau',  prix:350000,    ville:'Dakar', type_bien:'Appartement', transaction:'Location', statut:'valide',     vues:67, created:'05 mai 2026' },
  { id:3, titre:'Terrain a Saly',          prix:25000000,  ville:'Mbour', type_bien:'Terrain',     transaction:'Vente',    statut:'en_attente', vues:23, created:'10 mai 2026' },
  { id:4, titre:'Bureau Almadies',         prix:800000,    ville:'Dakar', type_bien:'Bureau',      transaction:'Location', statut:'valide',     vues:45, created:'12 mai 2026' },
  { id:5, titre:'Maison a Thies',          prix:85000000,  ville:'Thies', type_bien:'Maison',      transaction:'Vente',    statut:'refuse',     vues:12, created:'15 mai 2026' },
]

const BADGE = { valide:'badge-green', en_attente:'badge-yellow', refuse:'badge-red' }
const LABEL = { valide:'Valide', en_attente:'En attente', refuse:'Refuse' }

export default function GererAnnonces() {
  const [annonces, setAnnonces] = useState(mockAnnonces)
  const [search, setSearch]     = useState('')
  const [filtre, setFiltre]     = useState('tous')

  const filtered = annonces.filter(a => {
    const matchSearch = a.titre.toLowerCase().includes(search.toLowerCase())
    const matchFiltre = filtre === 'tous' || a.statut === filtre
    return matchSearch && matchFiltre
  })

  const deleteAnnonce = (id) => {
    if (window.confirm('Supprimer cette annonce ?')) setAnnonces(prev => prev.filter(a => a.id !== id))
  }

  return (
    <div className="flex min-h-screen bg-gray-50">
      <SidebarAgent />
      <main className="flex-1 p-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Mes Annonces</h1>
            <p className="text-gray-400 text-sm mt-1">{annonces.length} annonces au total</p>
          </div>
          <Link to="/agent/annonces/new" className="btn-primary"><FiPlus size={16}/> Nouvelle annonce</Link>
        </div>

        <div className="flex gap-3 mb-5 flex-wrap">
          {[{k:'tous',l:'Toutes'},{k:'valide',l:'Validees'},{k:'en_attente',l:'En attente'},{k:'refuse',l:'Refusees'}].map(f => (
            <button key={f.k} onClick={() => setFiltre(f.k)}
              className={`px-4 py-1.5 rounded-xl text-sm font-medium border transition-all ${
                filtre === f.k ? 'bg-primary text-white border-primary' : 'bg-white text-gray-500 border-gray-200 hover:border-primary hover:text-primary'
              }`}>
              {f.l} <span className="ml-1 opacity-60 text-xs">({f.k === 'tous' ? annonces.length : annonces.filter(a => a.statut === f.k).length})</span>
            </button>
          ))}
          <div className="relative ml-auto">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={15}/>
            <input className="border border-gray-200 rounded-xl pl-9 pr-4 py-2 text-sm focus:outline-none focus:border-primary bg-white w-56"
              placeholder="Rechercher..." value={search} onChange={e => setSearch(e.target.value)}/>
          </div>
        </div>

        <div className="card p-0 overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>{['Annonce','Ville','Type','Prix','Statut','Vues','Date','Actions'].map(h => (
                <th key={h} className="text-left py-3 px-4 text-gray-400 font-medium text-xs uppercase">{h}</th>
              ))}</tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr><td colSpan={8} className="text-center py-10 text-gray-400">Aucune annonce trouvee</td></tr>
              ) : filtered.map(a => (
                <tr key={a.id} className="border-b border-gray-50 hover:bg-gray-50">
                  <td className="py-3 px-4 font-semibold text-gray-800 max-w-40 truncate">{a.titre}</td>
                  <td className="py-3 px-4 text-gray-500 text-xs">{a.ville}</td>
                  <td className="py-3 px-4 text-gray-500 text-xs">{a.type_bien}</td>
                  <td className="py-3 px-4 font-semibold text-primary text-xs">{Number(a.prix).toLocaleString()}</td>
                  <td className="py-3 px-4"><span className={BADGE[a.statut]}>{LABEL[a.statut]}</span></td>
                  <td className="py-3 px-4 text-gray-400 text-xs flex items-center gap-1"><FiEye size={12}/>{a.vues}</td>
                  <td className="py-3 px-4 text-gray-400 text-xs">{a.created}</td>
                  <td className="py-3 px-4">
                    <div className="flex gap-2">
                      <Link to={`/annonces/${a.id}`} className="p-1.5 text-gray-400 hover:text-blue-500 hover:bg-blue-50 rounded-lg transition"><FiEye size={14}/></Link>
                      <button className="p-1.5 text-gray-400 hover:text-primary hover:bg-green-50 rounded-lg transition"><FiEdit2 size={14}/></button>
                      <button onClick={() => deleteAnnonce(a.id)} className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition"><FiTrash2 size={14}/></button>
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
