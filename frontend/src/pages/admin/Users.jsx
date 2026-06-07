import { useState } from 'react'
import SidebarAdmin from '../../components/common/SidebarAdmin'
import { FiSearch, FiEdit2, FiTrash2, FiX, FiCheck } from 'react-icons/fi'

const mockUsers = [
  { id:1,  nom:'Admin Systeme',   email:'admin@habitat.sn',    telephone:'+221 77 000 00 00', role:'admin',  actif:true,  created:'01 jan 2026' },
  { id:2,  nom:'Amadou Diallo',   email:'amadou@agent.sn',     telephone:'+221 77 111 11 11', role:'agent',  actif:true,  created:'05 jan 2026' },
  { id:3,  nom:'Fatou Ndiaye',    email:'fatou@agent.sn',      telephone:'+221 77 222 22 22', role:'agent',  actif:true,  created:'08 jan 2026' },
  { id:4,  nom:'Ousmane Diop',    email:'ousmane@gmail.com',   telephone:'+221 76 111 11 11', role:'client', actif:true,  created:'10 jan 2026' },
  { id:5,  nom:'Aissatou Fall',   email:'aissatou@gmail.com',  telephone:'+221 76 222 22 22', role:'client', actif:true,  created:'12 jan 2026' },
  { id:6,  nom:'Ibrahima Sow',    email:'ibrahima@agent.sn',   telephone:'+221 77 333 33 33', role:'agent',  actif:false, created:'15 jan 2026' },
  { id:7,  nom:'Khady Sarr',      email:'khady@gmail.com',     telephone:'+221 76 333 33 33', role:'client', actif:true,  created:'18 jan 2026' },
  { id:8,  nom:'Modou Fall',      email:'modou@gmail.com',     telephone:'+221 76 444 44 44', role:'client', actif:false, created:'20 jan 2026' },
]

const ROLE_BADGE = { admin:'bg-red-100 text-red-700', agent:'bg-amber-100 text-amber-700', client:'bg-blue-100 text-blue-700' }

export default function AdminUsers() {
  const [users, setUsers]     = useState(mockUsers)
  const [search, setSearch]   = useState('')
  const [filtre, setFiltre]   = useState('tous')
  const [editing, setEditing] = useState(null)
  const [editForm, setEditForm] = useState({})

  const filtered = users.filter(u => {
    const matchRole   = filtre === 'tous' || u.role === filtre
    const matchSearch = u.nom.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase())
    return matchRole && matchSearch
  })

  const toggleActif  = (id) => setUsers(prev => prev.map(u => u.id === id ? {...u, actif: !u.actif} : u))
  const deleteUser   = (id) => { if (window.confirm('Supprimer ?')) setUsers(prev => prev.filter(u => u.id !== id)) }
  const openEdit     = (u)  => { setEditing(u.id); setEditForm({...u}) }
  const saveEdit     = ()   => { setUsers(prev => prev.map(u => u.id === editing ? {...editForm} : u)); setEditing(null) }

  return (
    <div className="flex min-h-screen bg-gray-100">
      <SidebarAdmin />
      <main className="flex-1 p-8">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Gestion Utilisateurs</h1>
          <p className="text-gray-400 text-sm mt-1">{users.length} utilisateurs inscrits</p>
        </div>

        <div className="grid grid-cols-3 gap-4 mb-6">
          {[
            { label:'Agents',  val: users.filter(u=>u.role==='agent').length,  bg:'bg-amber-50',  text:'text-amber-600'  },
            { label:'Clients', val: users.filter(u=>u.role==='client').length, bg:'bg-blue-50',   text:'text-blue-600'   },
            { label:'Actifs',  val: users.filter(u=>u.actif).length,           bg:'bg-green-50',  text:'text-green-600'  },
          ].map(s => (
            <div key={s.label} className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 flex items-center gap-4">
              <div className={`w-10 h-10 ${s.bg} ${s.text} rounded-lg flex items-center justify-center text-xl font-bold`}>{s.val}</div>
              <p className="text-gray-500 font-medium">{s.label}</p>
            </div>
          ))}
        </div>

        <div className="flex gap-3 mb-5 flex-wrap">
          {[{k:'tous',l:'Tous'},{k:'admin',l:'Admins'},{k:'agent',l:'Agents'},{k:'client',l:'Clients'}].map(f => (
            <button key={f.k} onClick={() => setFiltre(f.k)}
              className={`px-4 py-1.5 rounded-lg text-sm font-medium border transition-all ${filtre === f.k ? 'bg-gray-900 text-white border-gray-900' : 'bg-white text-gray-500 border-gray-200 hover:border-gray-900 hover:text-gray-900'}`}>
              {f.l}
            </button>
          ))}
          <div className="relative ml-auto">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={15}/>
            <input className="border border-gray-200 rounded-lg pl-9 pr-4 py-2 text-sm focus:outline-none bg-white w-60"
              placeholder="Rechercher..." value={search} onChange={e => setSearch(e.target.value)}/>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>{['Utilisateur','Email','Telephone','Role','Statut','Inscription','Actions'].map(h => (
                <th key={h} className="text-left py-3 px-4 text-gray-400 font-medium text-xs uppercase">{h}</th>
              ))}</tr>
            </thead>
            <tbody>
              {filtered.map(u => (
                <tr key={u.id} className="border-b border-gray-50 hover:bg-gray-50">
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-sm ${u.role === 'admin' ? 'bg-red-500' : u.role === 'agent' ? 'bg-amber-500' : 'bg-primary'}`}>
                        {u.nom[0]}
                      </div>
                      <p className="font-semibold text-gray-800">{u.nom}</p>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-gray-500 text-xs">{u.email}</td>
                  <td className="py-3 px-4 text-gray-500 text-xs">{u.telephone}</td>
                  <td className="py-3 px-4"><span className={`badge ${ROLE_BADGE[u.role]}`}>{u.role}</span></td>
                  <td className="py-3 px-4">
                    <button onClick={() => toggleActif(u.id)}
                      className={`text-xs px-3 py-1 rounded-full font-semibold border transition ${u.actif ? 'bg-green-50 text-green-700 border-green-200' : 'bg-red-50 text-red-600 border-red-200'}`}>
                      {u.actif ? 'Actif' : 'Suspendu'}
                    </button>
                  </td>
                  <td className="py-3 px-4 text-gray-400 text-xs">{u.created}</td>
                  <td className="py-3 px-4">
                    <div className="flex gap-2">
                      <button onClick={() => openEdit(u)} className="p-1.5 text-gray-400 hover:text-primary hover:bg-green-50 rounded-lg transition"><FiEdit2 size={14}/></button>
                      {u.role !== 'admin' && <button onClick={() => deleteUser(u.id)} className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition"><FiTrash2 size={14}/></button>}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {editing && (
          <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 px-4">
            <div className="bg-white rounded-2xl shadow-xl w-full max-w-md">
              <div className="flex items-center justify-between p-6 border-b border-gray-100">
                <h2 className="font-bold text-lg text-gray-900">Modifier utilisateur</h2>
                <button onClick={() => setEditing(null)} className="text-gray-400 hover:text-gray-600"><FiX size={20}/></button>
              </div>
              <div className="p-6 space-y-4">
                {[{label:'Nom',key:'nom'},{label:'Email',key:'email'},{label:'Telephone',key:'telephone'}].map(f => (
                  <div key={f.key}>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">{f.label}</label>
                    <input className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-primary"
                      value={editForm[f.key] || ''} onChange={e => setEditForm({...editForm, [f.key]: e.target.value})}/>
                  </div>
                ))}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Role</label>
                  <select className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-primary"
                    value={editForm.role} onChange={e => setEditForm({...editForm, role: e.target.value})}>
                    <option value="client">Client</option>
                    <option value="agent">Agent</option>
                    <option value="admin">Admin</option>
                  </select>
                </div>
                <div className="flex gap-3 pt-2">
                  <button onClick={() => setEditing(null)} className="flex-1 py-2.5 border border-gray-200 rounded-xl text-sm text-gray-500 hover:bg-gray-50">Annuler</button>
                  <button onClick={saveEdit} className="flex-1 py-2.5 bg-gray-900 text-white rounded-xl text-sm font-medium hover:bg-gray-800 flex items-center justify-center gap-2">
                    <FiCheck size={15}/> Enregistrer
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
