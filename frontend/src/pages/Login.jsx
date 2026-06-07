import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { FiHome, FiMail, FiLock, FiEye, FiEyeOff } from 'react-icons/fi'

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ email:'', password:'' })
  const [showPwd, setShowPwd] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault(); setLoading(true); setError('')
    try {
      const roles = { 'admin@habitat.sn':'admin', 'agent@habitat.sn':'agent', 'client@habitat.sn':'client' }
      const role = roles[form.email]
      if (!role) throw new Error('Email incorrect')
      const mockUser = { id:1, nom: role === 'admin' ? 'Admin' : role === 'agent' ? 'Amadou Diallo' : 'Ousmane Diop', email: form.email, role }
      login(mockUser, 'mock_token_123')
      if (role === 'admin') navigate('/admin/dashboard')
      else if (role === 'agent') navigate('/agent/dashboard')
      else navigate('/')
    } catch { setError('Email ou mot de passe incorrect.') }
    finally { setLoading(false) }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-white flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2.5">
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
              <FiHome className="text-white text-lg"/>
            </div>
            <span className="font-display font-bold text-xl text-gray-900">Senegal <span className="text-primary">Habitat</span></span>
          </Link>
          <p className="text-gray-400 mt-2 text-sm">Connectez-vous a votre espace</p>
        </div>
        <div className="card shadow-lg">
          <h1 className="text-xl font-bold text-gray-900 mb-6">Connexion</h1>
          {error && <div className="bg-red-50 border border-red-200 text-red-600 rounded-xl px-4 py-3 text-sm mb-4">{error}</div>}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Email</label>
              <div className="relative">
                <FiMail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16}/>
                <input type="email" required className="input pl-10" placeholder="votre@email.com"
                  value={form.email} onChange={e => setForm({...form, email: e.target.value})}/>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Mot de passe</label>
              <div className="relative">
                <FiLock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16}/>
                <input type={showPwd ? 'text' : 'password'} required className="input pl-10 pr-10" placeholder="••••••••"
                  value={form.password} onChange={e => setForm({...form, password: e.target.value})}/>
                <button type="button" onClick={() => setShowPwd(!showPwd)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                  {showPwd ? <FiEyeOff size={16}/> : <FiEye size={16}/>}
                </button>
              </div>
            </div>
            <button type="submit" disabled={loading} className="btn-primary w-full justify-center py-3">
              {loading ? 'Connexion...' : 'Se connecter'}
            </button>
          </form>
          <div className="mt-4 p-3 bg-green-50 rounded-xl text-xs text-green-700">
            <p className="font-semibold mb-1">Comptes de test :</p>
            <p>Admin : admin@habitat.sn</p>
            <p>Agent : agent@habitat.sn</p>
            <p>Client : client@habitat.sn</p>
            <p>Mot de passe : n importe lequel</p>
          </div>
          <p className="text-center text-sm text-gray-500 mt-4">
            Pas de compte ? <Link to="/register" className="text-primary font-semibold hover:underline">S inscrire</Link>
          </p>
        </div>
      </div>
    </div>
  )
}
