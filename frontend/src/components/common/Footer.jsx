import { Link } from 'react-router-dom'
import { FiHome, FiPhone, FiMail, FiMapPin } from 'react-icons/fi'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 pt-14 pb-6 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 bg-primary rounded-xl flex items-center justify-center">
                <FiHome className="text-white text-lg" />
              </div>
              <div>
                <span className="font-display font-bold text-white">Sénégal</span>
                <span className="font-display font-bold text-primary-light"> Habitat</span>
              </div>
            </div>
            <p className="text-sm leading-relaxed">
              La plateforme de référence pour l'immobilier au Sénégal. Trouvez votre bien idéal partout au pays.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Navigation</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="hover:text-primary transition-colors">Accueil</Link></li>
              <li><Link to="/annonces" className="hover:text-primary transition-colors">Annonces</Link></li>
              <li><Link to="/recherche" className="hover:text-primary transition-colors">Recherche</Link></li>
              <li><Link to="/contact" className="hover:text-primary transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Villes</h4>
            <ul className="space-y-2 text-sm">
              {['Dakar','Thiès','Saint-Louis','Kaolack','Mbour','Ziguinchor'].map(v => (
                <li key={v}><Link to={`/annonces?ville=${v}`} className="hover:text-primary transition-colors">{v}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2"><FiMapPin size={14} className="text-primary flex-shrink-0"/> Dakar, Sénégal</li>
              <li className="flex items-center gap-2"><FiPhone size={14} className="text-primary flex-shrink-0"/> +221 77 000 00 00</li>
              <li className="flex items-center gap-2"><FiMail size={14} className="text-primary flex-shrink-0"/> contact@senegalhabitat.sn</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-sm">© 2025 Sénégal Habitat — Tous droits réservés</p>
          <p className="text-sm">Fait avec ❤️ au Sénégal</p>
        </div>
      </div>
    </footer>
  )
}
