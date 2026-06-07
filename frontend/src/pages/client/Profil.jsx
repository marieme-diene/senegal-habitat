import { useState } from 'react'
import Navbar from '../../components/common/Navbar'
import Footer from '../../components/common/Footer'
import { useAuth } from '../../context/AuthContext'
import { FiUser, FiMail, FiPhone, FiEdit2, FiCheck } from 'react-icons/fi'

export default function ClientProfil() {
  const { user } = useAuth()
  const [editing, setEditing] = useState(false)
  const [form, setForm] = useState({
    nom:       user?.nom       || '',
    prenom:    user?.prenom    || '',
    email:     user?.email     || '',
    telephone: user?.telephone || '',
  })
  const [saved, setSaved] = useState(false)

  const handleSave = (e) => {
    e.preventDefault()
    setSaved(true)
    setEditing(false)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-2xl mx-auto px-4 py-10">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Mon Profil</h1>

        <div className="card">
          {/* Avatar */}
          <div className="flex items-center gap-5 mb-6 pb-6 border-b border-gray-100">
            <div className="w-20 h-20 bg-gradient-to-br from-primary to-green-400 rounded-2xl flex items-center justify-center text-white font-bold text-3xl">
              {form.nom[0] || 'U'}
            </div>
            <div>
              <h2 className="font-bold text-xl text-gray-900">{form.prenom} {form.nom}</h2>
              <span className={`badge ${user?.role === 'agent' ? 'badge-orange' : 'badge-blue'} mt-1`}>
                {user?.role === 'agent' ? 'Agent immobilier' : 'Client'}
              </span>
            </div>
            <button onClick={() => setEditing(!editing)} className="ml-auto btn-outline text-sm py-2">
              <FiEdit2 size={14}/> Modifier
            </button>
          </div>

          {saved && (
            <div className="flex items-center gap-2 bg-green-50 border border-green-200 text-green-700 rounded-xl px-4 py-3 text-sm mb-4">
              <FiCheck size={16}/> Profil mis a jour avec succes !
            </div>
          )}

          <form onSubmit={handleSave} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Prenom</label>
                <div className="relative">
                  <FiUser className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={15}/>
                  <input className={`input pl-9 ${!editing ? 'bg-gray-50 cursor-not-allowed' : ''}`}
                    disabled={!editing} value={form.prenom}
                    onChange={e => setForm({...form, prenom: e.target.value})}/>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Nom</label>
                <input className={`input ${!editing ? 'bg-gray-50 cursor-not-allowed' : ''}`}
                  disabled={!editing} value={form.nom}
                  onChange={e => setForm({...form, nom: e.target.value})}/>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Email</label>
              <div className="relative">
                <FiMail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={15}/>
                <input type="email" className={`input pl-9 ${!editing ? 'bg-gray-50 cursor-not-allowed' : ''}`}
                  disabled={!editing} value={form.email}
                  onChange={e => setForm({...form, email: e.target.value})}/>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Telephone</label>
              <div className="relative">
                <FiPhone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={15}/>
                <input className={`input pl-9 ${!editing ? 'bg-gray-50 cursor-not-allowed' : ''}`}
                  disabled={!editing} value={form.telephone}
                  onChange={e => setForm({...form, telephone: e.target.value})}/>
              </div>
            </div>
            {editing && (
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setEditing(false)} className="btn-outline flex-1 justify-center">Annuler</button>
                <button type="submit" className="btn-primary flex-1 justify-center"><FiCheck size={15}/> Sauvegarder</button>
              </div>
            )}
          </form>
        </div>
      </div>
      <Footer />
    </div>
  )
}
