import { useState } from 'react'
import SidebarAgent from '../../components/common/SidebarAgent'
import { useNavigate } from 'react-router-dom'
import { FiCheckCircle } from 'react-icons/fi'

const TYPES   = ['Appartement','Maison','Villa','Terrain','Immeuble','Bureau','Boutique']
const VILLES  = ['Dakar','Thies','Saint-Louis','Kaolack','Mbour','Ziguinchor']
const CHAMBRES = ['1','2','3','4','5','6+']

export default function NouvelleAnnonce() {
  const navigate = useNavigate()
  const [saved, setSaved] = useState(false)
  const [form, setForm] = useState({
    titre:'', description:'', prix:'', ville:'Dakar', quartier:'',
    surface:'', chambres:'', salles_bain:'', type_bien:'Appartement', transaction:'Vente',
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    setSaved(true)
    setTimeout(() => navigate('/agent/annonces'), 2000)
  }

  if (saved) return (
    <div className="flex min-h-screen bg-gray-50">
      <SidebarAgent />
      <main className="flex-1 flex items-center justify-center">
        <div className="text-center">
          <FiCheckCircle className="mx-auto text-primary mb-4" size={60}/>
          <h2 className="font-display text-2xl font-bold text-gray-900 mb-2">Annonce soumise !</h2>
          <p className="text-gray-400">En attente de validation par un administrateur.</p>
        </div>
      </main>
    </div>
  )

  return (
    <div className="flex min-h-screen bg-gray-50">
      <SidebarAgent />
      <main className="flex-1 p-8">
        <div className="max-w-3xl">
          <h1 className="text-2xl font-bold text-gray-900 mb-1">Nouvelle annonce</h1>
          <p className="text-gray-400 text-sm mb-6">Remplissez les informations de votre bien immobilier</p>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="card">
              <h3 className="font-bold text-gray-900 mb-4">Informations generales</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Titre de l annonce</label>
                  <input required className="input" placeholder="Ex: Villa moderne avec piscine aux Almadies"
                    value={form.titre} onChange={e => setForm({...form, titre: e.target.value})}/>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Type de bien</label>
                  <select className="input" value={form.type_bien} onChange={e => setForm({...form, type_bien: e.target.value})}>
                    {TYPES.map(t => <option key={t}>{t}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Transaction</label>
                  <select className="input" value={form.transaction} onChange={e => setForm({...form, transaction: e.target.value})}>
                    <option>Vente</option><option>Location</option>
                  </select>
                </div>
                <div className="col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Description</label>
                  <textarea required className="input min-h-28 resize-none"
                    placeholder="Description detaillee du bien..."
                    value={form.description} onChange={e => setForm({...form, description: e.target.value})}/>
                </div>
              </div>
            </div>

            <div className="card">
              <h3 className="font-bold text-gray-900 mb-4">Localisation</h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Ville</label>
                  <select className="input" value={form.ville} onChange={e => setForm({...form, ville: e.target.value})}>
                    {VILLES.map(v => <option key={v}>{v}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Quartier</label>
                  <input required className="input" placeholder="Ex: Almadies, Mermoz..."
                    value={form.quartier} onChange={e => setForm({...form, quartier: e.target.value})}/>
                </div>
              </div>
            </div>

            <div className="card">
              <h3 className="font-bold text-gray-900 mb-4">Caracteristiques</h3>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Prix (FCFA)</label>
                  <input type="number" required className="input" placeholder="Ex: 45000000"
                    value={form.prix} onChange={e => setForm({...form, prix: e.target.value})}/>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Surface (m2)</label>
                  <input type="number" className="input" placeholder="Ex: 150"
                    value={form.surface} onChange={e => setForm({...form, surface: e.target.value})}/>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Chambres</label>
                  <select className="input" value={form.chambres} onChange={e => setForm({...form, chambres: e.target.value})}>
                    <option value="">-</option>
                    {CHAMBRES.map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Salles de bain</label>
                  <select className="input" value={form.salles_bain} onChange={e => setForm({...form, salles_bain: e.target.value})}>
                    <option value="">-</option>
                    {['1','2','3','4+'].map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <button type="button" onClick={() => navigate('/agent/annonces')} className="btn-outline flex-1 justify-center">Annuler</button>
              <button type="submit" className="btn-primary flex-1 justify-center">Soumettre l annonce</button>
            </div>
          </form>
        </div>
      </main>
    </div>
  )
}
