import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import Navbar from '../components/common/Navbar'
import Footer from '../components/common/Footer'
import BienCard from '../components/common/BienCard'
import { FiSearch, FiX, FiSliders } from 'react-icons/fi'

const VILLES = ['Dakar','Thies','Saint-Louis','Kaolack','Mbour','Ziguinchor']
const TYPES  = ['Appartement','Maison','Villa','Terrain','Immeuble','Bureau','Boutique']
const CHAMBRES = ['1','2','3','4+']

const mockBiens = [
  { id:1,  titre:'Villa moderne aux Almadies',     prix:450000000, ville:'Dakar',       quartier:'Almadies',     surface:350, chambres:5, type_bien:'Villa',       transaction:'Vente',    image:'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=500&q=80' },
  { id:2,  titre:'Appartement F3 au Plateau',      prix:350000,    ville:'Dakar',       quartier:'Plateau',      surface:90,  chambres:3, type_bien:'Appartement', transaction:'Location', image:'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=500&q=80' },
  { id:3,  titre:'Maison R+1 a Thies',             prix:85000000,  ville:'Thies',       quartier:'Centre-ville', surface:180, chambres:4, type_bien:'Maison',      transaction:'Vente',    image:'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=500&q=80' },
  { id:4,  titre:'Terrain viabilise a Saly',       prix:25000000,  ville:'Mbour',       quartier:'Saly',         surface:500, chambres:null,type_bien:'Terrain',   transaction:'Vente',    image:'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=500&q=80' },
  { id:5,  titre:'Bureau moderne aux Almadies',    prix:800000,    ville:'Dakar',       quartier:'Almadies',     surface:120, chambres:null,type_bien:'Bureau',    transaction:'Location', image:'https://images.unsplash.com/photo-1497366216548-37526070297c?w=500&q=80' },
  { id:6,  titre:'Villa avec piscine a Saly',      prix:350000000, ville:'Mbour',       quartier:'Saly',         surface:450, chambres:6, type_bien:'Villa',       transaction:'Vente',    image:'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=500&q=80' },
  { id:7,  titre:'Appartement F2 a Mermoz',        prix:250000,    ville:'Dakar',       quartier:'Mermoz',       surface:65,  chambres:2, type_bien:'Appartement', transaction:'Location', image:'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=500&q=80' },
  { id:8,  titre:'Maison a Saint-Louis',           prix:45000000,  ville:'Saint-Louis', quartier:'Nord Foire',   surface:150, chambres:4, type_bien:'Maison',      transaction:'Vente',    image:'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=500&q=80' },
  { id:9,  titre:'Appartement F4 Sacre-Coeur',    prix:500000,    ville:'Dakar',       quartier:'Sacre-Coeur',  surface:120, chambres:4, type_bien:'Appartement', transaction:'Location', image:'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=500&q=80' },
  { id:10, titre:'Terrain a Ziguinchor',           prix:15000000,  ville:'Ziguinchor',  quartier:'Centre',       surface:300, chambres:null,type_bien:'Terrain',   transaction:'Vente',    image:'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=500&q=80' },
  { id:11, titre:'Villa a Kaolack',                prix:120000000, ville:'Kaolack',     quartier:'Medina',       surface:280, chambres:5, type_bien:'Villa',       transaction:'Vente',    image:'https://images.unsplash.com/photo-1494526585095-c41746248156?w=500&q=80' },
  { id:12, titre:'Boutique a Sandaga',             prix:600000,    ville:'Dakar',       quartier:'Sandaga',      surface:45,  chambres:null,type_bien:'Boutique',  transaction:'Location', image:'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=500&q=80' },
]

export default function Annonces() {
  const [searchParams] = useSearchParams()
  const [showFilters, setShowFilters] = useState(false)
  const [favoris, setFavoris] = useState([])
  const [filters, setFilters] = useState({
    search: '', ville: searchParams.get('ville') || '',
    type_bien: '', transaction: searchParams.get('transaction') || '',
    chambres: '', prix_min: '', prix_max: '',
  })

  const filtered = mockBiens.filter(b => {
    if (filters.search && !b.titre.toLowerCase().includes(filters.search.toLowerCase())) return false
    if (filters.ville && b.ville !== filters.ville) return false
    if (filters.type_bien && b.type_bien !== filters.type_bien) return false
    if (filters.transaction && b.transaction !== filters.transaction) return false
    if (filters.prix_min && b.prix < Number(filters.prix_min)) return false
    if (filters.prix_max && b.prix > Number(filters.prix_max)) return false
    if (filters.chambres) {
      if (filters.chambres === '4+' && b.chambres < 4) return false
      else if (filters.chambres !== '4+' && b.chambres !== Number(filters.chambres)) return false
    }
    return true
  })

  const resetFilters = () => setFilters({ search:'', ville:'', type_bien:'', transaction:'', chambres:'', prix_min:'', prix_max:'' })
  const toggleFavori = (id) => setFavoris(prev => prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id])
  const hasFilters = Object.values(filters).some(v => v !== '')

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="bg-white border-b border-gray-100 py-8 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="font-display text-3xl font-bold text-gray-900 mb-1">Annonces immobilières</h1>
          <p className="text-gray-400 text-sm">{filtered.length} bien(s) trouvé(s)</p>
          <div className="flex gap-3 mt-5 flex-wrap">
            <div className="relative flex-1 min-w-52">
              <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16}/>
              <input className="input pl-9" placeholder="Rechercher..."
                value={filters.search} onChange={e => setFilters({...filters, search: e.target.value})} />
            </div>
            <select className="input w-auto min-w-36" value={filters.ville} onChange={e => setFilters({...filters, ville: e.target.value})}>
              <option value="">Toutes les villes</option>
              {VILLES.map(v => <option key={v}>{v}</option>)}
            </select>
            <select className="input w-auto min-w-36" value={filters.transaction} onChange={e => setFilters({...filters, transaction: e.target.value})}>
              <option value="">Vente et Location</option>
              <option>Vente</option>
              <option>Location</option>
            </select>
            <button onClick={() => setShowFilters(!showFilters)}
              className={`btn-outline ${showFilters ? 'border-primary text-primary' : ''}`}>
              <FiSliders size={16}/> Filtres
            </button>
            {hasFilters && (
              <button onClick={resetFilters} className="btn-outline text-red-500 border-red-200">
                <FiX size={16}/> Reinitialiser
              </button>
            )}
          </div>
          {showFilters && (
            <div className="mt-4 p-4 bg-gray-50 rounded-xl border border-gray-100 grid grid-cols-2 md:grid-cols-4 gap-3">
              <div>
                <label className="text-xs font-semibold text-gray-500 block mb-1">Type de bien</label>
                <select className="input text-sm" value={filters.type_bien} onChange={e => setFilters({...filters, type_bien: e.target.value})}>
                  <option value="">Tous</option>
                  {TYPES.map(t => <option key={t}>{t}</option>)}
                </select>
              </div>
              <div>
                <label className="text-xs font-semibold text-gray-500 block mb-1">Chambres</label>
                <select className="input text-sm" value={filters.chambres} onChange={e => setFilters({...filters, chambres: e.target.value})}>
                  <option value="">Toutes</option>
                  {CHAMBRES.map(c => <option key={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label className="text-xs font-semibold text-gray-500 block mb-1">Prix min (FCFA)</label>
                <input type="number" className="input text-sm" placeholder="0"
                  value={filters.prix_min} onChange={e => setFilters({...filters, prix_min: e.target.value})} />
              </div>
              <div>
                <label className="text-xs font-semibold text-gray-500 block mb-1">Prix max (FCFA)</label>
                <input type="number" className="input text-sm" placeholder="999999999"
                  value={filters.prix_max} onChange={e => setFilters({...filters, prix_max: e.target.value})} />
              </div>
            </div>
          )}
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 py-10">
        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-gray-500 text-lg font-medium">Aucun bien trouve</p>
            <button onClick={resetFilters} className="btn-primary mt-4">Reinitialiser</button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map(b => (
              <BienCard key={b.id} bien={b} onFavori={toggleFavori} isFavori={favoris.includes(b.id)} />
            ))}
          </div>
        )}
      </div>
      <Footer />
    </div>
  )
}
