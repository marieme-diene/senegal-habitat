import { useState } from 'react'
import SidebarAgent from '../../components/common/SidebarAgent'
import { FiSend } from 'react-icons/fi'

const mockMessages = [
  { id:1, client:'Ousmane Diop',  bien:'Villa aux Almadies',     messages:[{ from:'client', text:'Bonjour, est-ce que le bien est encore disponible ?', time:'10:30' },{ from:'agent', text:'Oui, le bien est toujours disponible. Voulez-vous planifier une visite ?', time:'11:00' }] },
  { id:2, client:'Fatou Ndiaye',  bien:'Appartement F3 Plateau', messages:[{ from:'client', text:'Quel est le montant de la caution pour cet appartement ?', time:'14:00' }] },
  { id:3, client:'Ibrahima Sarr', bien:'Terrain a Saly',         messages:[{ from:'client', text:'Est-ce que le terrain est viabilise ?', time:'09:15' },{ from:'agent', text:'Oui, eau et electricite disponibles.', time:'09:45' },{ from:'client', text:'Parfait ! Je suis interesse.', time:'10:00' }] },
]

export default function AgentMessages() {
  const [selected, setSelected] = useState(mockMessages[0])
  const [reply, setReply] = useState('')

  const sendReply = () => {
    if (!reply.trim()) return
    setSelected(prev => ({
      ...prev,
      messages: [...prev.messages, {
        from: 'agent', text: reply,
        time: new Date().toLocaleTimeString('fr-FR', { hour:'2-digit', minute:'2-digit' })
      }]
    }))
    setReply('')
  }

  return (
    <div className="flex min-h-screen bg-gray-50">
      <SidebarAgent />
      <main className="flex-1 p-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Messages</h1>
        <div className="flex gap-5 h-[600px]">
          <div className="w-72 bg-white rounded-2xl border border-gray-100 overflow-hidden flex flex-col">
            {mockMessages.map(m => (
              <button key={m.id} onClick={() => setSelected(m)}
                className={`p-4 text-left border-b border-gray-50 hover:bg-gray-50 transition-colors ${selected?.id === m.id ? 'bg-green-50 border-l-4 border-l-primary' : ''}`}>
                <p className="font-semibold text-gray-800 text-sm">{m.client}</p>
                <p className="text-xs text-gray-400 truncate mt-0.5">{m.bien}</p>
                <p className="text-xs text-gray-300 truncate mt-1">{m.messages[m.messages.length-1].text}</p>
              </button>
            ))}
          </div>
          {selected && (
            <div className="flex-1 bg-white rounded-2xl border border-gray-100 flex flex-col overflow-hidden">
              <div className="p-4 border-b border-gray-100 bg-gray-50">
                <p className="font-semibold text-gray-800">{selected.client}</p>
                <p className="text-xs text-gray-400">{selected.bien}</p>
              </div>
              <div className="flex-1 p-4 overflow-y-auto space-y-3">
                {selected.messages.map((msg, i) => (
                  <div key={i} className={`flex ${msg.from === 'agent' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-xs px-4 py-2.5 rounded-2xl text-sm ${msg.from === 'agent' ? 'bg-primary text-white' : 'bg-gray-100 text-gray-800'}`}>
                      <p>{msg.text}</p>
                      <p className={`text-xs mt-1 ${msg.from === 'agent' ? 'text-green-100' : 'text-gray-400'}`}>{msg.time}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="p-4 border-t border-gray-100 flex gap-3">
                <input className="input flex-1 text-sm" placeholder="Votre reponse..."
                  value={reply} onChange={e => setReply(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && sendReply()}/>
                <button onClick={sendReply} className="btn-primary px-4 py-2.5"><FiSend size={16}/></button>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
