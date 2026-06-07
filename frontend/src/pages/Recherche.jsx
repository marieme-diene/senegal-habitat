import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/common/Navbar'
import Footer from '../components/common/Footer'
import BienCard from '../components/common/BienCard'
import { FiSearch, FiMapPin } from 'react-icons/fi'

const VILLES  = ['Dakar','Thiès','Saint-Louis','Kaolack','Mbour','Ziguinchor']
const TYPES   = ['Appartement','Maison','Villa','Terrain','Immeuble','Bureau','Boutique']

const mockBiens = [
  { id:1,  titre:'Villa moderne à Almadies',   prix:450000000, ville:'Dakar',  quartier:'Almadies',  surface:350, chambres:5, type_bien:'Villa',      transaction:'Vente',    image:'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=400&q=80' },
  { id:2,  titre:'Appartement F3 au Plateau',  prix:350000,    ville:'Dakar',  quartier:'Plateau',   surface:90,  chambres:3, type_bien:'Appartement', transaction:'Location', image:'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=400&q=80' },
  { id:3,  titre:'Maison R+1 à Thiès',         prix:85000000,  ville:'Thiès',  quartier:'Centre',    surface:180, chambres:4, type_bien:'Maison',      transaction:'Vente',    image:'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=400&q=80' },
  { id:4,  titre:'Terrain viabilisé à Mbour',  prix:25000000,  ville:'Mbour',  quartier:'Saly',      surface:500, chambres:null,type_bien:'Terrain',   transaction:'Vente',    image:'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=400&q=80' },
  { id:7,  titre:'Appartement F2 à Mermoz',    prix:250000,    ville:'Dakar',  quartier:'Mermoz',    surface:65,  chambres:2, type_bien:'Appartement', transaction:'Location', image:'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400&q=80' },
  { id:8,  titre:'Maison à Saint-Louis',        prix:55000000,  ville:'Saint-Louis',quartier:'Nord', surface:150, chambres:3, type_bien:'Maison',      transaction:'Vente',    image:'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80' },
]

export default function Recherche() {
  const [filters, setFilters] = useState({ ville:'', type:'', transaction:'tous', prix_min:'', prix_max:'', chambres:'' })
  const [searched, setSearched] = useState(false)
  const [results, setResults]   = useState([])
  const [favoris, setFavoris]   = useState([])

  const handleSearch = (e) => {
    e.preventDefault()
    const filtered = mockBiens.filter(b => {
      if (filters.ville && b.ville !== filters.ville) return false
      if (filters.type  && b.type_bien !== filters.type) return false
      if (filters.transaction !== 'tous' && b.transaction !== filters.transaction) return false
      if (filters.prix_min && b.prix < Number(filters.prix_min)) return false
      if (filters.prix_max && b.prix > Number(filters.prix_max)) return false
      if (filters.chambres && filters.chambres !== '4+' && b.chambres !== Number(filters.chambres)) return false
      if (filters.chambres === '4+' && b.chambres < 4) return false
      return true
    })
    setResults(filtered)
    setSearched(true)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-5xl mx-auto px-4 py-12">
        <div className="text-center mb-10">
          <h1 className="font-display text-3xl font-bold text-gray-900 mb-2">Recherche avancée</h1>
          <p className="text-gray-400">Trouvez le bien qui correspond exactement à vos critères</p>
        </div>

        <form onSubmit={handleSearch} className="card shadow-md mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <label className="text-xs font-bold text-gray-500 uppercase mb-1 block">Transaction</label>
              <select className="input" value={filters.transaction} onChange={e => setFilters({...filters, transaction: e.target.value})}>
                <option value="tous">Tous</option>
                <option value="Vente">Vente</option>
                <option value="Location">Location</option>
              </select>
            </div>
            <div>
              <label className="text-xs font-bold text-gray-500 uppercase mb-1 block">Ville</label>
              <select className="input" value={filters.ville} onChange={e => setFilters({...filters, ville: e.target.value})}>
                <option value="">Toutes les villes</option>
                {VILLES.map(v => <option key={v}>{v}</option>)}
              </select>
            </div>
            <div>
              <label className="text-xs font-bold text-gray-500 uppercase mb-1 block">Type de bien</label>
              <select className="input" value={filters.type} onChange={e => setFilters({...filters, type: e.target.value})}>
                <option value="">Tous les types</option>
                {TYPES.map(t => <option key={t}>{t}</option>)}
              </select>
            </div>
            <div>
              <label className="text-xs font-bold text-gray-500 uppercase mb-1 block">Prix min (FCFA)</label>
              <input type="number" className="input" placeholder="0"
                value={filters.prix_min} onChange={e => setFilters({...filters, prix_min: e.target.value})} />
            </div>
            <div>
              <label className="text-xs font-bold text-gray-500 uppercase mb-1 block">Prix max (FCFA)</label>
              <input type="number" className="input" placeholder="Illimité"
                value={filters.prix_max} onChange={e => setFilters({...filters, prix_max: e.target.value})} />
            </div>
            <div>
              <label className="text-xs font-bold text-gray-500 uppercase mb-1 block">Chambres</label>
              <select className="input" value={filters.chambres} onChange={e => setFilters({...filters, chambres: e.target.value})}>
                <option value="">Peu importe</option>
                <option value="1">1 chambre</option>
                <option value="2">2 chambres</option>
                <option value="3">3 chambres</option>
                <option value="4+">4 chambres et plus</option>
              </select>
            </div>
          </div>
          <button type="submit" className="btn-primary w-full justify-center mt-5 py-3 text-base">
            <FiSearch size={18} /> Lancer la recherche
          </button>
        </form>

        {searched && (
          <div>
            <p className="text-gray-500 mb-6 font-medium">
              <span className="text-primary font-bold">{results.length}</span> résultat{results.length > 1 ? 's' : ''} trouvé{results.length > 1 ? 's' : ''}
            </p>
            {results.length === 0 ? (
              <div className="text-center py-16">
                <div className="text-5xl mb-4">🔍</div>
                <p className="text-gray-400 text-lg">Aucun bien ne correspond à votre recherche</p>
                <p className="text-gray-300 text-sm mt-1">Essayez de modifier vos critères</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {results.map(b => (
                  <BienCard key={b.id} bien={b}
                    onFavori={id => setFavoris(prev => prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id])}
                    isFavori={favoris.includes(b.id)} />
                ))}
              </div>
            )}
          </div>
        )}
      </div>
      <Footer />
    </div>
  )
}
