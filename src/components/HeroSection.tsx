import { Search, Plus, ArrowRight } from "lucide-react"
import { Link } from "react-router-dom"

export function HeroSection() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Background Image avec overlay optimisé */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2070&auto=format&fit=crop')",
        }}
      />
      {/* Gradient overlay plus sophistiqué */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900/70 via-slate-900/60 to-slate-900/80" />

      {/* Subtle pattern overlay */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fillRule='evenodd'%3E%3Cg fill='%23ffffff' fillOpacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 md:px-6 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 mb-8">
          <span className="w-2 h-2 bg-[#F58220] rounded-full animate-pulse" />
          <span className="text-sm font-medium text-white/90">Plateforme officielle du Congo</span>
        </div>

        {/* Titre principal */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-[1.1] tracking-tight text-white mb-6 max-w-4xl mx-auto text-balance">
          Votre avenir se{" "}
          <span className="relative">
            <span className="relative z-10 text-transparent bg-clip-text bg-gradient-to-r from-[#F58220] to-[#ff9a40]">
              forme
            </span>
            <span className="absolute -bottom-2 left-0 w-full h-3 bg-[#F58220]/20 -skew-x-6" />
          </span>{" "}
          ici
        </h1>

        {/* Sous-titre */}
        <p className="text-lg md:text-xl text-slate-200 mb-10 max-w-2xl mx-auto leading-relaxed">
          Découvrez des opportunités de formation provenant d'organisations du monde entier. Lancez votre carrière avec
          PNFC.
        </p>

        {/* Boutons CTA */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link
            to="/catalogue"
            className="group flex items-center justify-center gap-3 px-8 py-4 bg-[#0055A4] hover:bg-[#004080] text-white text-base font-semibold rounded-xl transition-all duration-300 shadow-lg shadow-[#0055A4]/30 hover:shadow-xl hover:shadow-[#0055A4]/40 hover:-translate-y-0.5"
          >
            <Search className="w-5 h-5" />
            <span>Découvrir les formations</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            to="/register"
            className="group flex items-center justify-center gap-3 px-8 py-4 bg-[#F58220] hover:bg-[#d96f12] text-white text-base font-semibold rounded-xl transition-all duration-300 shadow-lg shadow-[#F58220]/30 hover:shadow-xl hover:shadow-[#F58220]/40 hover:-translate-y-0.5"
          >
            <Plus className="w-5 h-5" />
            <span>Publier une formation</span>
          </Link>
        </div>

        {/* Stats rapides */}
        <div className="mt-16 grid grid-cols-3 gap-8 max-w-xl mx-auto">
          {[
            { value: "500+", label: "Formations" },
            { value: "10k+", label: "Apprenants" },
            { value: "50+", label: "Partenaires" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-2xl md:text-3xl font-bold text-white">{stat.value}</p>
              <p className="text-sm text-slate-400 mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center p-2">
          <div className="w-1.5 h-3 bg-white/50 rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  )
}
