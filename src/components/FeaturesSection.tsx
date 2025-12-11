import { BookOpen, Filter, Globe, Award, Users, TrendingUp } from "lucide-react"

export function FeaturesSection() {
  const features = [
    {
      icon: BookOpen,
      title: "Formations Variées",
      description: "Accédez à des formations de qualité provenant d'organisations réputées du monde entier.",
      color: "#0055A4",
    },
    {
      icon: Filter,
      title: "Filtrage Intelligent",
      description:
        "Filtrez par pays, domaine, durée et type de formation pour trouver exactement ce que vous cherchez.",
      color: "#F58220",
    },
    {
      icon: Globe,
      title: "Portée Mondiale",
      description: "Connectez-vous avec des opportunités de formation à travers le monde, incluant l'OIF.",
      color: "#0055A4",
    },
    {
      icon: Award,
      title: "Certifications",
      description: "Obtenez des certifications reconnues pour valoriser votre parcours professionnel.",
      color: "#F58220",
    },
    {
      icon: Users,
      title: "Communauté Active",
      description: "Rejoignez une communauté dynamique de professionnels et apprenants passionnés.",
      color: "#0055A4",
    },
    {
      icon: TrendingUp,
      title: "Suivi de Progression",
      description: "Suivez vos progrès et atteignez vos objectifs grâce à notre tableau de bord personnalisé.",
      color: "#F58220",
    },
  ]

  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 bg-[#0055A4]/5 text-[#0055A4] text-sm font-semibold rounded-full mb-4">
            Nos avantages
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-slate-900 mb-4">
            Pourquoi choisir{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0055A4] to-[#F58220]">PNFC</span> ?
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Une plateforme centralisée pour accéder à toutes les opportunités de formation et développer vos
            compétences.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div
                key={index}
                className="group relative p-8 rounded-2xl bg-white border border-slate-200 hover:border-transparent hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                {/* Gradient background on hover */}
                <div
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ background: `linear-gradient(135deg, ${feature.color}08, ${feature.color}03)` }}
                />

                <div className="relative">
                  {/* Icon */}
                  <div
                    className="w-14 h-14 rounded-xl flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110"
                    style={{ backgroundColor: `${feature.color}10` }}
                  >
                    <Icon className="w-7 h-7" style={{ color: feature.color }} />
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
                  <p className="text-slate-600 leading-relaxed">{feature.description}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
