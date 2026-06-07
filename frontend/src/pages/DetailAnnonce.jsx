import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import Navbar from '../components/common/Navbar'
import Footer from '../components/common/Footer'
import { FiMapPin, FiMaximize, FiHome, FiDroplet, FiPhone, FiMail, FiHeart, FiShare2, FiCheckCircle } from 'react-icons/fi'
const mockBiens = [
  { id:1, titre:'Villa moderne aux Almadies', prix:450000000, ville:'Dakar', quartier:'Almadies', surface:350, chambres:5, salles_bain:3, type_bien:'Villa', transaction:'Vente', description:'Magnifique villa moderne aux Almadies avec vue sur mer, piscine, jardin paysager et finitions haut de gamme. Idéale pour une famille. Quartier résidentiel calme et sécurisé.', latitude:14.7167, longitude:-17.4677, agent:{ nom:'Amadou Diallo', telephone:'+221 77 111 11 11', email:'amadou@agent.sn' }, images:['https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80','https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80','https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800&q=80'] },
]

export default function DetailAnnonce() {
  const { id } = useParams()
  const bien = mockBiens.find(b => b.id === Number(id)) || mockBiens[0]
  const [imgIdx, setImgIdx] = useState(0)
  const [isFavori, setIsFavori] = useState(false)
  const [msgForm, setMsgForm] = useState({ nom:'', email:'', message:'' })
  const [sent, setSent] = useState(false)

  const handleSend = (e) => {
    e.preventDefault()
    setSent(true)
    setTimeout(() => { setSent(false); setMsgForm({ nom:'', email:'', message:'' }) }, 3000)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-6xl mx-auto px-4 py-10">

        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-gray-400 mb-6">
          <Link to="/" className="hover:text-primary">Accueil</Link>
          <span>/</span>
          <Link to="/annonces" className="hover:text-primary">Annonces</Link>
          <span>/</span>
          <span className="text-gray-600">{bien.titre}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Colonne principale */}
          <div className="lg:col-span-2">
            {/* Galerie */}
            <div className="rounded-2xl overflow-hidden bg-gray-200 mb-4 relative">
              <img src={bien.images[imgIdx]} alt={bien.titre} className="w-full h-80 object-cover" />
              <div className="absolute top-4 right-4 flex gap-2">
                <button onClick={() => setIsFavori(!isFavori)}
                  className={`w-9 h-9 rounded-full flex items-center justify-center shadow-md transition-all ${isFavori ? 'bg-red-500 text-white' : 'bg-white text-gray-500'}`}>
                  <FiHeart size={16} fill={isFavori ? 'currentColor' : 'none'}/>
                </button>
                <button className="w-9 h-9 rounded-full bg-white flex items-center justify-center shadow-md text-gray-500 hover:text-primary">
                  <FiShare2 size={16}/>
                </button>
              </div>
            </div>
            <div className="flex gap-2 mb-6">
              {bien.images.map((img, i) => (
                <button key={i} onClick={() => setImgIdx(i)}
                  className={`rounded-xl overflow-hidden border-2 transition-all ${imgIdx === i ? 'border-primary' : 'border-transparent'}`}>
                  <img src={img} alt="" className="w-20 h-16 object-cover"/>
                </button>
              ))}
            </div>

            {/* Infos */}
            <div className="card mb-6">
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="badge-green">{bien.transaction}</span>
                <span className="badge-gray">{bien.type_bien}</span>
              </div>
              <h1 className="font-display text-2xl font-bold text-gray-900 mb-2">{bien.titre}</h1>
              <p className="text-gray-400 flex items-center gap-1 mb-4"><FiMapPin size={14}/> {bien.quartier}, {bien.ville}</p>

              <div className="grid grid-cols-3 gap-4 py-4 border-y border-gray-100 mb-4">
                {bien.surface && (
                  <div className="text-center">
                    <FiMaximize className="mx-auto text-primary mb-1" size={20}/>
                    <p className="font-bold text-gray-900">{bien.surface} m²</p>
                    <p className="text-xs text-gray-400">Surface</p>
                  </div>
                )}
                {bien.chambres && (
                  <div className="text-center">
                  <FiHome className="mx-auto text-primary mb-1" size={20}/>                    <p className="font-bold text-gray-900">{bien.chambres}</p>
                    <p className="text-xs text-gray-400">Chambres</p>
                  </div>
                )}
                {bien.salles_bain && (
                  
                  <div className="text-center">
                    <FiDroplet className="mx-auto text-primary mb-1" size={20}/>
                    <p className="font-bold text-gray-900">{bien.salles_bain}</p>
                    <p className="text-xs text-gray-400">Salles de bain</p>
                  </div>
                )}
              </div>

              <h3 className="font-bold text-gray-900 mb-2">Description</h3>
              <p className="text-gray-500 leading-relaxed">{bien.description}</p>
            </div>

            {/* Localisation */}
            <div className="card">
              <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                <FiMapPin className="text-primary"/> Localisation
              </h3>
              <div className="bg-gradient-to-br from-green-50 to-emerald-100 rounded-xl h-48 flex items-center justify-center">
                <div className="text-center">
                  <FiMapPin className="mx-auto text-primary mb-2" size={32}/>
                  <p className="font-semibold text-gray-700">{bien.quartier}, {bien.ville}</p>
                  <p className="text-xs text-gray-400 mt-1">Lat: {bien.latitude} | Lon: {bien.longitude}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Colonne droite */}
          <div className="space-y-5">
            {/* Prix */}
            <div className="card">
              <p className="text-3xl font-bold text-primary mb-1">{Number(bien.prix).toLocaleString()} FCFA</p>
              {bien.transaction === 'Location' && <p className="text-xs text-gray-400">par mois</p>}
              <p className="text-sm text-gray-400 mt-2">{bien.transaction}</p>
            </div>

            {/* Agent */}
            <div className="card">
              <h3 className="font-bold text-gray-900 mb-4">Agent immobilier</h3>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-primary to-green-400 rounded-full flex items-center justify-center text-white font-bold text-lg">
                  {bien.agent.nom[0]}
                </div>
                <div>
                  <p className="font-semibold text-gray-800">{bien.agent.nom}</p>
                  <p className="text-xs text-gray-400">Agent vérifié</p>
                </div>
                <FiCheckCircle className="text-primary ml-auto" size={18}/>
              </div>
              <a href={`tel:${bien.agent.telephone}`} className="btn-primary w-full justify-center mb-2">
                <FiPhone size={15}/> {bien.agent.telephone}
              </a>
              <a href={`mailto:${bien.agent.email}`} className="btn-outline w-full justify-center">
                <FiMail size={15}/> Envoyer un email
              </a>
            </div>

            {/* Formulaire contact */}
            <div className="card">
              <h3 className="font-bold text-gray-900 mb-4">Envoyer un message</h3>
              {sent ? (
                <div className="text-center py-4">
                  <FiCheckCircle className="mx-auto text-primary mb-2" size={32}/>
                  <p className="font-semibold text-gray-800">Message envoyé !</p>
                </div>
              ) : (
                <form onSubmit={handleSend} className="space-y-3">
                  <input className="input text-sm" placeholder="Votre nom"
                    value={msgForm.nom} onChange={e => setMsgForm({...msgForm, nom: e.target.value})} required/>
                  <input type="email" className="input text-sm" placeholder="Votre email"
                    value={msgForm.email} onChange={e => setMsgForm({...msgForm, email: e.target.value})} required/>
                  <textarea className="input text-sm min-h-24 resize-none"
                    placeholder="Je suis interesse par ce bien..."
                    value={msgForm.message} onChange={e => setMsgForm({...msgForm, message: e.target.value})} required/>
                  <button type="submit" className="btn-primary w-full justify-center">Envoyer</button>
                </form>
              )}
            </div>

            {/* Demande visite */}
            <div className="card bg-green-50 border-green-100">
              <h3 className="font-bold text-gray-900 mb-2">Demander une visite</h3>
              <p className="text-sm text-gray-500 mb-3">Planifiez une visite avec notre agent.</p>
              <input type="date" className="input text-sm mb-3"/>
              <button className="btn-primary w-full justify-center">Demander une visite</button>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  )
}
