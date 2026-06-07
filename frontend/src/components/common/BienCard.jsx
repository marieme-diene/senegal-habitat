import { Link } from 'react-router-dom'
import { FiMapPin, FiMaximize, FiHome, FiHeart } from 'react-icons/fi'

const TYPE_COLORS = {
  Vente:    'badge-orange',
  Location: 'badge-blue',
}

const BIEN_ICONS = {
  Appartement: '🏢',
  Maison:      '🏠',
  Villa:       '🏡',
  Terrain:     '🌿',
  Immeuble:    '🏗️',
  Bureau:      '🏢',
  Boutique:    '🏪',
}

export default function BienCard({ bien, onFavori, isFavori }) {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border border-gray-100">
      <div className="relative h-52 bg-gradient-to-br from-green-50 to-emerald-100 overflow-hidden">
        {bien.image ? (
          <img src={bien.image} alt={bien.titre} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <span className="text-6xl">{BIEN_ICONS[bien.type_bien] || '🏠'}</span>
          </div>
        )}
        <div className="absolute top-3 left-3 flex gap-2">
          <span className={TYPE_COLORS[bien.transaction] || 'badge-gray'}>{bien.transaction}</span>
          <span className="badge bg-white/90 text-gray-700">{bien.type_bien}</span>
        </div>
        {onFavori && (
          <button onClick={() => onFavori(bien.id)}
            className={`absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center transition-all ${
              isFavori ? 'bg-red-500 text-white' : 'bg-white/90 text-gray-400 hover:text-red-500'
            }`}>
            <FiHeart size={15} fill={isFavori ? 'currentColor' : 'none'} />
          </button>
        )}
      </div>

      <div className="p-5">
        <h3 className="font-bold text-gray-900 text-base mb-1 truncate">{bien.titre}</h3>
        <p className="text-gray-400 text-xs flex items-center gap-1 mb-3">
          <FiMapPin size={11} /> {bien.quartier}, {bien.ville}
        </p>

        <div className="flex items-center gap-3 mb-4 text-xs text-gray-500">
          {bien.surface && (
            <span className="flex items-center gap-1">
              <FiMaximize size={12} className="text-primary" /> {bien.surface} m²
            </span>
          )}
          {bien.chambres && (
            <span className="flex items-center gap-1">
              <FiHome size={12} className="text-primary" /> {bien.chambres} ch.
            </span>
          )}
        </div>

        <div className="flex items-center justify-between">
          <div>
            <p className="text-xl font-bold text-primary">
              {Number(bien.prix).toLocaleString()} FCFA
            </p>
            {bien.transaction === 'Location' && (
              <p className="text-xs text-gray-400">/mois</p>
            )}
          </div>
          <Link to={`/annonces/${bien.id}`} className="btn-primary text-xs py-2 px-4">
            Voir détails
          </Link>
        </div>
      </div>
    </div>
  )
}