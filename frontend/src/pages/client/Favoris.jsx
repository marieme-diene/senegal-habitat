import { useState } from 'react'
import Navbar from '../../components/common/Navbar'
import Footer from '../../components/common/Footer'
import BienCard from '../../components/common/BienCard'
import { FiHeart } from 'react-icons/fi'
import { Link } from 'react-router-dom'

const mockFavoris = [
  { id:1, titre:'Villa moderne aux Almadies',  prix:450000000, ville:'Dakar', quartier:'Almadies', surface:350, chambres:5, type_bien:'Villa',       transaction:'Vente',    image:'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=500&q=80' },
  { id:2, titre:'Appartement F3 au Plateau',   prix:350000,    ville:'Dakar', quartier:'Plateau',  surface:90,  chambres:3, type_bien:'Appartement', transaction:'Location', image:'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=500&q=80' },
  { id:3, titre:'Villa avec piscine a Saly',   prix:350000000, ville:'Mbour', quartier:'Saly',     surface:450, chambres:6, type_bien:'Villa',       transaction:'Vente',    image:'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=500&q=80' },
]

export default function ClientFavoris() {
  const [favoris, setFavoris] = useState(mockFavoris)

  const removeFavori = (id) => setFavoris(prev => prev.filter(f => f.id !== id))

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-6xl mx-auto px-4 py-10">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 bg-red-50 text-red-500 rounded-xl flex items-center justify-center">
            <FiHeart size={20} fill="currentColor"/>
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Mes Favoris</h1>
            <p className="text-gray-400 text-sm">{favoris.length} bien(s) sauvegarde(s)</p>
          </div>
        </div>

        {favoris.length === 0 ? (
          <div className="text-center py-20 card">
            <FiHeart className="mx-auto text-gray-200 mb-4" size={64}/>
            <h3 className="font-bold text-gray-700 text-xl mb-2">Aucun favori</h3>
            <p className="text-gray-400 mb-6">Ajoutez des biens a vos favoris pour les retrouver ici.</p>
            <Link to="/annonces" className="btn-primary">Parcourir les annonces</Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {favoris.map(b => (
              <BienCard key={b.id} bien={b} onFavori={removeFavori} isFavori={true} />
            ))}
          </div>
        )}
      </div>
      <Footer />
    </div>
  )
}
