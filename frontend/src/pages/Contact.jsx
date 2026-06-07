import { useState } from 'react'
import Navbar from '../components/common/Navbar'
import Footer from '../components/common/Footer'
import { FiMapPin, FiPhone, FiMail, FiClock, FiCheckCircle } from 'react-icons/fi'

export default function Contact() {
  const [form, setForm] = useState({ nom:'', email:'', sujet:'', message:'' })
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault(); setSent(true)
    setTimeout(() => { setSent(false); setForm({ nom:'', email:'', sujet:'', message:'' }) }, 3000)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-5xl mx-auto px-4 py-12">
        <div className="text-center mb-10">
          <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-2">Nous contacter</p>
          <h1 className="font-display text-3xl font-bold text-gray-900">Parlons de votre projet</h1>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-5">
            {[
              { icon: FiMapPin, label:'Adresse',   val:'Dakar, Plateau, Senegal',       color:'bg-green-50 text-green-600' },
              { icon: FiPhone,  label:'Telephone', val:'+221 77 000 00 00',             color:'bg-blue-50 text-blue-600' },
              { icon: FiMail,   label:'Email',     val:'contact@senegalhabitat.sn',     color:'bg-purple-50 text-purple-600' },
              { icon: FiClock,  label:'Horaires',  val:'Lun-Sam : 8h - 18h',           color:'bg-orange-50 text-orange-600' },
            ].map(item => (
              <div key={item.label} className="card flex items-center gap-4">
                <div className={`w-12 h-12 ${item.color} rounded-xl flex items-center justify-center flex-shrink-0`}>
                  <item.icon size={20}/>
                </div>
                <div>
                  <p className="text-xs text-gray-400 font-semibold uppercase">{item.label}</p>
                  <p className="font-semibold text-gray-800">{item.val}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="card">
            <h2 className="font-bold text-gray-900 mb-5">Envoyer un message</h2>
            {sent ? (
              <div className="text-center py-8">
                <FiCheckCircle className="mx-auto text-primary mb-3" size={40}/>
                <p className="font-bold text-gray-900">Message envoye !</p>
                <p className="text-gray-400 text-sm mt-1">Nous vous repondrons dans les plus brefs delais.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Nom complet</label>
                    <input required className="input text-sm" placeholder="Votre nom"
                      value={form.nom} onChange={e => setForm({...form, nom: e.target.value})}/>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Email</label>
                    <input type="email" required className="input text-sm" placeholder="votre@email.com"
                      value={form.email} onChange={e => setForm({...form, email: e.target.value})}/>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Sujet</label>
                  <input required className="input text-sm" placeholder="Objet de votre message"
                    value={form.sujet} onChange={e => setForm({...form, sujet: e.target.value})}/>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Message</label>
                  <textarea required className="input text-sm min-h-28 resize-none" placeholder="Votre message..."
                    value={form.message} onChange={e => setForm({...form, message: e.target.value})}/>
                </div>
                <button type="submit" className="btn-primary w-full justify-center py-3">Envoyer</button>
              </form>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  )
}
