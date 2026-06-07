import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { FiHome, FiUser, FiMail, FiLock, FiPhone } from 'react-icons/fi'

export default function Register() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ nom:'', prenom:'', email:'', telephone:'', password:'', role:'client' })
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault(); setLoading(true)
    setTimeout(() => {
      const mockUser = { id: Date.now(), nom: form.nom, prenom: form.prenom, email: form.email, role: form.role }
      login(mockUser, 'mock_token_register')
      if (form.role === 'agent') navigate('/agent/dashboard')
      else navigate('/')
      setLoading(false)
    }, 800)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-white flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2.5">
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
              <FiHome className="text-white text-lg"/>
            </div>
            <span className="font-display font-bold text-xl text-gray-900">Senegal <span className="text-primary">Habitat</span></span>
          </Link>
          <p className="text-gray-400 mt-2 text-sm">Creez votre compte gratuit</p>
        </div>
        <div className="card shadow-lg">
          <h1 className="text-xl font-bold text-gray-900 mb-4">Inscription</h1>
          <div className="flex gap-3 mb-5">
            {[{val:'client',label:'Je suis client'},{val:'agent',label:'Je suis agent'}].map(r => (
              <button key={r.val} type="button" onClick={() => setForm({...form, role: r.val})}
                className={`flex-1 py-2.5 rounded-xl text-sm font-semibold border-2 transition-all ${form.role === r.val ? 'border-primary bg-primary text-white' : 'border-gray-200 text-gray-500 hover:border-primary'}`}>
                {r.label}
              </button>
            ))}
          </div>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Prenom</label>
                <div className="relative"><FiUser className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={15}/>
                  <input required className="input pl-9 text-sm" placeholder="Prenom"
                    value={form.prenom} onChange={e => setForm({...form, prenom: e.target.value})}/>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Nom</label>
                <input required className="input text-sm" placeholder="Nom"
                  value={form.nom} onChange={e => setForm({...form, nom: e.target.value})}/>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Email</label>
              <div className="relative"><FiMail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={15}/>
                <input type="email" required className="input pl-9 text-sm" placeholder="votre@email.com"
                  value={form.email} onChange={e => setForm({...form, email: e.target.value})}/>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Telephone</label>
              <div className="relative"><FiPhone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={15}/>
                <input required className="input pl-9 text-sm" placeholder="+221 7X XXX XX XX"
                  value={form.telephone} onChange={e => setForm({...form, telephone: e.target.value})}/>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Mot de passe</label>
              <div className="relative"><FiLock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={15}/>
                <input type="password" required className="input pl-9 text-sm" placeholder="••••••••"
                  value={form.password} onChange={e => setForm({...form, password: e.target.value})}/>
              </div>
            </div>
            <button type="submit" disabled={loading} className="btn-primary w-full justify-center py-3">
              {loading ? 'Creation...' : 'Creer mon compte'}
            </button>
          </form>
          <p className="text-center text-sm text-gray-500 mt-4">
            Deja un compte ? <Link to="/login" className="text-primary font-semibold hover:underline">Se connecter</Link>
          </p>
        </div>
      </div>
    </div>
  )
}
