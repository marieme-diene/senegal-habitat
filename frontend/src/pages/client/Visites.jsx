import { useState } from 'react'
import Navbar from '../../components/common/Navbar'
import Footer from '../../components/common/Footer'
import { FiCalendar, FiMapPin, FiX } from 'react-icons/fi'

const mockVisites = [
  { id:1, bien:'Villa aux Almadies',      ville:'Dakar',       date:'2026-06-05', heure:'10:00', statut:'accepte'    },
  { id:2, bien:'Appartement F3 Plateau',  ville:'Dakar',       date:'2026-06-08', heure:'14:00', statut:'en_attente' },
  { id:3, bien:'Terrain a Saly',          ville:'Mbour',       date:'2026-06-10', heure:'09:00', statut:'refuse'     },
]

const BADGE = { en_attente:'badge-yellow', accepte:'badge-green', refuse:'badge-red' }
const LABEL = { en_attente:'En attente', accepte:'Confirmee', refuse:'Refusee' }

export default function ClientVisites() {
  const [visites, setVisites] = useState(mockVisites)

  const annuler = (id) => {
    if (window.confirm('Annuler cette demande de visite ?')) setVisites(prev => prev.filter(v => v.id !== id))
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-3xl mx-auto px-4 py-10">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Mes Visites</h1>
        {visites.length === 0 ? (
          <div className="card text-center py-16">
            <FiCalendar className="mx-auto text-gray-200 mb-4" size={56}/>
            <p className="text-gray-500 font-medium">Aucune visite planifiee</p>
          </div>
        ) : (
          <div className="space-y-4">
            {visites.map(v => (
              <div key={v.id} className="card flex items-center gap-5">
                <div className="w-12 h-12 bg-primary-pale text-primary rounded-xl flex items-center justify-center flex-shrink-0">
                  <FiCalendar size={22}/>
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-gray-900">{v.bien}</h3>
                  <p className="text-sm text-gray-400 flex items-center gap-1 mt-0.5"><FiMapPin size={12}/>{v.ville}</p>
                  <p className="text-sm text-gray-500 mt-1">{v.date} a {v.heure}</p>
                </div>
                <span className={BADGE[v.statut]}>{LABEL[v.statut]}</span>
                {v.statut === 'en_attente' && (
                  <button onClick={() => annuler(v.id)} className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition">
                    <FiX size={16}/>
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
      <Footer />
    </div>
  )
}
