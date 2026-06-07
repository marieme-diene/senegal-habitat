import { useState } from 'react'
import Navbar from '../../components/common/Navbar'
import Footer from '../../components/common/Footer'
import { FiSend, FiMessageSquare } from 'react-icons/fi'

const mockConversations = [
  { id:1, agent:'Amadou Diallo', bien:'Villa aux Almadies',     messages:[{ from:'client', text:'Bonjour, est-ce que le bien est encore disponible ?', time:'10:30' },{ from:'agent', text:'Oui, toujours disponible ! Voulez-vous visiter ?', time:'11:00' }] },
  { id:2, agent:'Fatou Ndiaye',  bien:'Appartement F3 Plateau', messages:[{ from:'client', text:'Quel est le montant de la caution ?', time:'14:00' },{ from:'agent', text:'La caution est de 2 mois de loyer soit 700 000 FCFA.', time:'14:30' }] },
]

export default function ClientMessages() {
  const [selected, setSelected] = useState(mockConversations[0])
  const [msg, setMsg] = useState('')

  const send = () => {
    if (!msg.trim()) return
    setSelected(prev => ({
      ...prev,
      messages: [...prev.messages, {
        from: 'client', text: msg,
        time: new Date().toLocaleTimeString('fr-FR', { hour:'2-digit', minute:'2-digit' })
      }]
    }))
    setMsg('')
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-5xl mx-auto px-4 py-10">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Mes Messages</h1>
        {mockConversations.length === 0 ? (
          <div className="card text-center py-16">
            <FiMessageSquare className="mx-auto text-gray-200 mb-4" size={56}/>
            <p className="text-gray-500 font-medium">Aucun message</p>
          </div>
        ) : (
          <div className="flex gap-5 h-[550px]">
            <div className="w-72 bg-white rounded-2xl border border-gray-100 overflow-hidden flex flex-col">
              {mockConversations.map(c => (
                <button key={c.id} onClick={() => setSelected(c)}
                  className={`p-4 text-left border-b border-gray-50 hover:bg-gray-50 transition-colors ${selected?.id === c.id ? 'bg-green-50 border-l-4 border-l-primary' : ''}`}>
                  <p className="font-semibold text-gray-800 text-sm">{c.agent}</p>
                  <p className="text-xs text-gray-400 truncate mt-0.5">{c.bien}</p>
                  <p className="text-xs text-gray-300 truncate mt-1">{c.messages[c.messages.length-1].text}</p>
                </button>
              ))}
            </div>
            {selected && (
              <div className="flex-1 bg-white rounded-2xl border border-gray-100 flex flex-col overflow-hidden">
                <div className="p-4 border-b border-gray-100 bg-gray-50">
                  <p className="font-semibold text-gray-800">{selected.agent}</p>
                  <p className="text-xs text-gray-400">{selected.bien}</p>
                </div>
                <div className="flex-1 p-4 overflow-y-auto space-y-3">
                  {selected.messages.map((m, i) => (
                    <div key={i} className={`flex ${m.from === 'client' ? 'justify-end' : 'justify-start'}`}>
                      <div className={`max-w-xs px-4 py-2.5 rounded-2xl text-sm ${m.from === 'client' ? 'bg-primary text-white' : 'bg-gray-100 text-gray-800'}`}>
                        <p>{m.text}</p>
                        <p className={`text-xs mt-1 ${m.from === 'client' ? 'text-green-100' : 'text-gray-400'}`}>{m.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="p-4 border-t border-gray-100 flex gap-3">
                  <input className="input flex-1 text-sm" placeholder="Votre message..."
                    value={msg} onChange={e => setMsg(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && send()}/>
                  <button onClick={send} className="btn-primary px-4 py-2.5"><FiSend size={16}/></button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
      <Footer />
    </div>
  )
}
