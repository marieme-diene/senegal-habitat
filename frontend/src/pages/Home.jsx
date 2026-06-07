import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import Navbar from '../components/common/Navbar'
import Footer from '../components/common/Footer'
import BienCard from '../components/common/BienCard'
import { FiSearch, FiMapPin, FiArrowRight, FiCheckCircle, FiHome, FiTrendingUp, FiShield } from 'react-icons/fi'

const VILLES = ['Dakar', 'Thiès', 'Saint-Louis', 'Kaolack', 'Mbour', 'Ziguinchor']
const TYPES  = ['Appartement', 'Maison', 'Villa', 'Terrain', 'Immeuble', 'Bureau', 'Boutique']

const biensFeatured = [
  { id:1, titre:'Villa moderne à Almadies',       prix:450000000, ville:'Dakar',       quartier:'Almadies',    surface:350, chambres:5, type_bien:'Villa',      transaction:'Vente',    image:'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=500&q=80' },
  { id:2, titre:'Appartement F3 à Plateau',       prix:350000,    ville:'Dakar',       quartier:'Plateau',     surface:90,  chambres:3, type_bien:'Appartement', transaction:'Location', image:'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=500&q=80' },
  { id:3, titre:'Maison R+1 à Thiès',             prix:85000000,  ville:'Thiès',       quartier:'Centre-ville',surface:180, chambres:4, type_bien:'Maison',      transaction:'Vente',    image:'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=500&q=80' },
  { id:4, titre:'Terrain viabilisé à Mbour',      prix:25000000,  ville:'Mbour',       quartier:'Saly',        surface:500, chambres:null,type_bien:'Terrain',   transaction:'Vente',    image:'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=500&q=80' },
  { id:5, titre:'Bureau moderne aux Almadies',    prix:800000,    ville:'Dakar',       quartier:'Almadies',    surface:120, chambres:null,type_bien:'Bureau',    transaction:'Location', image:'https://images.unsplash.com/photo-1497366216548-37526070297c?w=500&q=80' },
  { id:6, titre:'Villa avec piscine à Saly',      prix:350000000, ville:'Mbour',       quartier:'Saly',        surface:450, chambres:6, type_bien:'Villa',       transaction:'Vente',    image:'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=500&q=80' },
]

const stats = [
  { val:'2 400+', label:'Annonces actives',   icon:'🏠' },
  { val:'850+',   label:'Agents immobiliers', icon:'👔' },
  { val:'12 000+',label:'Clients satisfaits', icon:'👥' },
  { val:'6',      label:'Villes couvertes',   icon:'📍' },
]

const avantages = [
  { icon: FiCheckCircle, title:'Annonces vérifiées',    desc:'Toutes nos annonces sont vérifiées par notre équipe pour garantir leur authenticité.' },
  { icon: FiMapPin,      title:'Géolocalisation',       desc:'Visualisez les biens sur une carte interactive et naviguez facilement.' },
  { icon: FiShield,      title:'Transactions sécurisées',desc:'Plateforme sécurisée pour toutes vos démarches immobilières.' },
  { icon: FiTrendingUp,  title:'Meilleurs prix',         desc:'Comparez les prix du marché et trouvez le meilleur rapport qualité/prix.' },
]

export default function Home() {
  const navigate = useNavigate()
  const [search, setSearch] = useState({ ville: '', type: '', transaction: 'tous' })
  const [favoris, setFavoris] = useState([])

  const handleSearch = (e) => {
    e.preventDefault()
    const params = new URLSearchParams()
    if (search.ville) params.set('ville', search.ville)
    if (search.type) params.set('type', search.type)
    if (search.transaction !== 'tous') params.set('transaction', search.transaction)
    navigate(`/annonces?${params.toString()}`)
  }

  const toggleFavori = (id) => {
    setFavoris(prev => prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id])
  }

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* HERO */}
      <section className="relative bg-gradient-to-br from-green-50 via-white to-emerald-50 py-20 px-4 overflow-hidden">
        <div className="absolute top-10 right-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl pointer-events-none"/>
        <div className="absolute bottom-10 left-10 w-48 h-48 bg-emerald-200/30 rounded-full blur-2xl pointer-events-none"/>

        <div className="max-w-5xl mx-auto text-center relative">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-1.5 rounded-full text-sm font-semibold mb-6">
            <FiHome size={14} /> La plateforme immobilière du Sénégal
          </div>
          <h1 className="font-display text-5xl md:text-6xl font-bold text-gray-900 leading-tight mb-6">
            Trouvez votre bien<br/>
            <span className="text-primary">idéal au Sénégal</span>
          </h1>
          <p className="text-gray-500 text-lg max-w-xl mx-auto mb-10">
            Des milliers d'annonces immobilières partout au Sénégal. Location, vente, appartements, villas, terrains...
          </p>

          {/* Barre de recherche */}
          <form onSubmit={handleSearch} className="bg-white rounded-2xl shadow-lg p-4 max-w-3xl mx-auto border border-gray-100">
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="flex-1">
                <div className="flex gap-1 mb-3">
                  {['tous','Vente','Location'].map(t => (
                    <button key={t} type="button"
                      onClick={() => setSearch({...search, transaction: t})}
                      className={`px-4 py-1.5 rounded-lg text-sm font-semibold transition-all ${
                        search.transaction === t ? 'bg-primary text-white' : 'text-gray-500 hover:bg-gray-100'
                      }`}>
                      {t === 'tous' ? 'Tous' : t}
                    </button>
                  ))}
                </div>
                <div className="flex gap-3">
                  <select className="input flex-1" value={search.ville} onChange={e => setSearch({...search, ville: e.target.value})}>
                    <option value="">Toutes les villes</option>
                    {VILLES.map(v => <option key={v}>{v}</option>)}
                  </select>
                  <select className="input flex-1" value={search.type} onChange={e => setSearch({...search, type: e.target.value})}>
                    <option value="">Type de bien</option>
                    {TYPES.map(t => <option key={t}>{t}</option>)}
                  </select>
                </div>
              </div>
              <button type="submit" className="btn-primary px-8 py-3 text-base self-end">
                <FiSearch size={18} /> Rechercher
              </button>
            </div>
          </form>

          {/* Tags villes rapides */}
          <div className="flex flex-wrap gap-2 justify-center mt-6">
            {VILLES.map(v => (
              <button key={v} onClick={() => navigate(`/annonces?ville=${v}`)}
                className="flex items-center gap-1 bg-white border border-gray-200 text-gray-600 text-xs px-3 py-1.5 rounded-full hover:border-primary hover:text-primary transition-all">
                <FiMapPin size={11} /> {v}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="bg-primary py-12 px-4">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map(s => (
            <div key={s.label} className="text-center text-white">
              <div className="text-3xl mb-2">{s.icon}</div>
              <p className="font-display font-bold text-3xl">{s.val}</p>
              <p className="text-green-100 text-sm mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ANNONCES EN VEDETTE */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-10">
            <div>
              <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-1">A la une</p>
              <h2 className="font-display text-3xl font-bold text-gray-900">Annonces en vedette</h2>
            </div>
            <Link to="/annonces" className="btn-outline hidden md:inline-flex">
              Voir toutes <FiArrowRight />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {biensFeatured.map(b => (
              <BienCard key={b.id} bien={b}
                onFavori={toggleFavori}
                isFavori={favoris.includes(b.id)} />
            ))}
          </div>
          <div className="text-center mt-8">
            <Link to="/annonces" className="btn-primary">
              Voir toutes les annonces <FiArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* AVANTAGES */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-2">Pourquoi nous choisir</p>
            <h2 className="font-display text-3xl font-bold text-gray-900">La référence immobilière au Sénégal</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {avantages.map(a => (
              <div key={a.title} className="card text-center hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-primary-pale text-primary rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <a.icon size={22} />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{a.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{a.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 bg-gradient-to-br from-primary to-green-700">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="font-display text-3xl font-bold text-white mb-4">
            Vous êtes agent immobilier ?
          </h2>
          <p className="text-green-100 mb-8">
            Publiez vos annonces gratuitement et atteignez des milliers de clients potentiels partout au Sénégal.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link to="/register" className="bg-white text-primary font-bold px-8 py-3.5 rounded-xl hover:bg-green-50 transition inline-flex items-center gap-2">
              Créer un compte agent <FiArrowRight />
            </Link>
            <Link to="/annonces" className="border-2 border-white/50 text-white font-semibold px-8 py-3.5 rounded-xl hover:bg-white/10 transition">
              Voir les annonces
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
