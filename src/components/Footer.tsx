import { Link } from "react-router-dom"
import { Mail, MapPin } from "lucide-react"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="mt-auto w-full bg-slate-900 text-slate-300">
      {/* Section principale */}
      <div className="container mx-auto px-4 md:px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 ">
            <img
              src="/logo.png"  
              alt="PNFC Logo"
              className="w-20 h-20 object-contain"
            />

              <span className="text-xl font-bold text-white">PNFC</span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed mb-6">
              Plateforme Nationale de Formation Congolaise - Votre portail pour les formations numériques au Congo.
            </p>
            {/* Contact rapide */}
            <div className="space-y-3">
              <a
                href="mailto:contact@pnfc.cd"
                className="flex items-center gap-2 text-sm text-slate-400 hover:text-[#F58220] transition-colors"
              >
                <Mail className="w-4 h-4" />
                contact@pnfc.cd
              </a>
              <div className="flex items-center gap-2 text-sm text-slate-400">
                <MapPin className="w-4 h-4" />
                Brazzaville, Congo
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">Navigation</h4>
            <ul className="space-y-3">
              {[
                { to: "/", label: "Accueil" },
                { to: "/catalogue", label: "Catalogue" },
            
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-slate-400 hover:text-[#F58220] transition-colors inline-flex items-center gap-1"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Légal */}
          <div>
            <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">Légal</h4>
            <ul className="space-y-3">
              {[
                { href: "#", label: "Conditions d'utilisation" },
                { href: "#", label: "Politique de confidentialité" },
                { href: "#", label: "Mentions légales" },
              ].map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-sm text-slate-400 hover:text-[#F58220] transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">Restez informé</h4>
            <p className="text-sm text-slate-400 mb-4">Inscrivez-vous pour recevoir les dernières formations.</p>
            <form className="space-y-3">
              <input
                type="email"
                placeholder="Votre email"
                className="w-full px-4 py-2.5 bg-slate-800 border border-slate-700 rounded-lg text-sm text-white placeholder:text-slate-500 focus:border-[#0055A4] focus:ring-1 focus:ring-[#0055A4] outline-none transition-colors"
              />
              <button
                type="submit"
                className="w-full px-4 py-2.5 bg-[#0055A4] hover:bg-[#004080] text-white text-sm font-semibold rounded-lg transition-colors"
              >
                S'abonner
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Barre de copyright */}
      <div className="border-t border-slate-800">
        <div className="container mx-auto px-4 md:px-6 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-slate-500 text-center md:text-left">
              © {currentYear} PNFC - Tous droits réservés.
            </p>
            <div className="flex items-center gap-6">
              <span className="text-xs text-slate-600">Fait avec passion par les etudiants de D-CLIC</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
