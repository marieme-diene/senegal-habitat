import { useState } from 'react'
import SidebarAgent from '../../components/common/SidebarAgent'
import { FiCalendar, FiCheck, FiX, FiPhone } from 'react-icons/fi'

const mockVisites = [
  { id:1, client:'Ousmane Diop',   telephone:'+221 76 111 11 11', bien:'Villa aux Almadies',     date:'2026-06-05', heure:'10:00', statut:'en_attente' },
  { id:2, client:'Fatou Ndiaye',   telephone:'+221 76 222 22 22', bien:'Appartement F3 Plateau', date:'2026-06-06', heure:'14:00', statut:'accepte'    },
  { id:3, client:'Ibrahima Sarr',  telephone:'+221 76 333 33 33', bien:'Terrain a Saly',         date:'2026-06-07', heure:'09:00', statut:'en_attente' },
  { id:4, client:'Aissatou Fall',  telephone:'+221 76 444 44 44', bien:'Bureau Almadies',        date:'2026-06-08', heure:'11:00', statut:'refuse'     },
]

const BADGE = { en_attente:'badge-yellow', accepte:'badge-green', refuse:'badge-red' }
const LABEL = { en_attente:'En attente', accepte:'Accepte', refuse:'Refuse' }

export default function GererVisites() {
  const [visites, setVisites] = useState(mockVisites)
  const updateStatut = (id, statut) => setVisites(prev => prev.map(v => v.id === id ? {...v, statut} : v))

  return (
    <div className="flex min-h-screen bg-gray-50">
      <SidebarAgent />
      <main className="flex-1 p-8">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Demandes de visites</h1>
          <p className="text-gray-400 text-sm mt-1">{visites.length} demandes au total</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {visites.map(v => (
            <div key={v.id} className="card">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-primary to-green-400 rounded-full flex items-center justify-center text-white font-bold">
                    {v.client[0]}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800">{v.client}</p>
                    <p className="text-xs text-gray-400 flex items-center gap-1"><FiPhone size={11}/>{v.telephone}</p>
                  </div>
                </div>
                <span className={BADGE[v.statut]}>{LABEL[v.statut]}</span>
              </div>
              <div className="bg-gray-50 rounded-xl p-3 mb-4">
                <p className="text-sm font-medium text-gray-700">{v.bien}</p>
                <p className="text-xs text-gray-400 flex items-center gap-1 mt-1">
                  <FiCalendar size={11}/> {v.date} a {v.heure}
                </p>
              </div>
              {v.statut === 'en_attente' && (
                <div className="flex gap-2">
                  <button onClick={() => updateStatut(v.id, 'accepte')} className="btn-primary flex-1 justify-center text-sm py-2">
                    <FiCheck size={14}/> Accepter
                  </button>
                  <button onClick={() => updateStatut(v.id, 'refuse')} className="btn-danger flex-1 justify-center text-sm py-2">
                    <FiX size={14}/> Refuser
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      </main>
    </div>
  )
}
