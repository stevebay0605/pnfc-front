"use client"

import { useNavigate } from "react-router-dom"
import { Star, MapPin, Clock, Award, ArrowRight } from "lucide-react"

interface RelatedFormation {
  id: number
  title: string
  image_url?: string
  provider?: string
  location?: string
  price?: number
  duree?: string
  level?: string
  rating?: number
  certificate?: boolean
  category?: string
}

interface RelatedFormationsProps {
  currentFormationId: number
  category?: string
}

const MOCK_RELATED: RelatedFormation[] = [
  {
    id: 2,
    title: "React Avancé et Hooks",
    image_url: "https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=600",
    provider: "OIF - PNFC",
    location: "Kinshasa",
    price: 35000,
    duree: "6 semaines",
    level: "Intermédiaire",
    rating: 4.7,
    certificate: true,
    category: "Développement",
  },
  {
    id: 3,
    title: "Node.js et Express",
    image_url: "https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=600",
    provider: "Université de Kinshasa",
    location: "Kinshasa",
    price: 40000,
    duree: "8 semaines",
    level: "Intermédiaire",
    rating: 4.6,
    certificate: true,
    category: "Développement",
  },
  {
    id: 4,
    title: "TypeScript Complet",
    image_url: "https://images.pexels.com/photos/3184287/pexels-photo-3184287.jpeg?auto=compress&cs=tinysrgb&w=600",
    provider: "OIF - PNFC",
    location: "En ligne",
    price: 30000,
    duree: "5 semaines",
    level: "Avancé",
    rating: 4.8,
    certificate: true,
    category: "Développement",
  },
  {
    id: 5,
    title: "API REST et Bases de Données",
    image_url: "https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=600",
    provider: "Institut de Technologie",
    location: "Brazzaville",
    price: 38000,
    duree: "7 semaines",
    level: "Intermédiaire",
    rating: 4.5,
    certificate: true,
    category: "Développement",
  },
]

export function RelatedFormations({ currentFormationId, category }: RelatedFormationsProps) {
  const navigate = useNavigate()

  const related = MOCK_RELATED.filter((f) => f.id !== currentFormationId).slice(0, 4)

  const handleViewFormation = (formationId: number) => {
    navigate(`/formation/${formationId}`)
    window.scrollTo(0, 0)
  }

  return (
    <div className="py-12">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-3xl font-bold text-slate-900 mb-2">Formations recommandées</h2>
          <p className="text-slate-600">Continuez votre apprentissage avec ces formations similaires</p>
        </div>
        <button
          onClick={() => navigate("/catalogues")}
          className="hidden md:flex items-center gap-2 px-6 py-3 text-[#0055A4] font-semibold hover:bg-[#0055A4]/5 rounded-xl transition-colors group"
        >
          Voir tout
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {related.map((formation) => (
          <div
            key={formation.id}
            className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm hover:shadow-xl hover:border-[#0055A4]/20 transition-all duration-300 hover:-translate-y-2 cursor-pointer"
            onClick={() => handleViewFormation(formation.id)}
          >
            {/* Image */}
            <div className="relative h-40 w-full bg-slate-200 overflow-hidden">
              <img
                src={formation.image_url || "https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg"}
                alt={formation.title}
                className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

              {formation.certificate && (
                <div className="absolute top-3 right-3 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5 shadow-lg">
                  <Award className="w-3.5 h-3.5" />
                  Certifiée
                </div>
              )}
            </div>

            {/* Content */}
            <div className="flex flex-1 flex-col p-5">
              {/* Category */}
              <p className="text-xs font-bold text-[#F58220] mb-2 uppercase tracking-wide">
                {formation.category || formation.level}
              </p>

              {/* Title */}
              <h3 className="font-bold text-slate-900 mb-3 text-base line-clamp-2 group-hover:text-[#0055A4] transition-colors">
                {formation.title}
              </h3>

              {/* Provider */}
              <p className="text-sm text-slate-500 mb-4">{formation.provider}</p>

              {/* Details */}
              <div className="flex items-center gap-4 mb-4 text-sm text-slate-500">
                {formation.location && (
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-slate-400" />
                    <span>{formation.location}</span>
                  </div>
                )}
                {formation.duree && (
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-slate-400" />
                    <span>{formation.duree}</span>
                  </div>
                )}
              </div>

              {/* Rating */}
              {formation.rating && (
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < Math.floor(formation.rating || 0) ? "fill-[#F58220] text-[#F58220]" : "text-slate-200"
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-sm font-semibold text-slate-700">{formation.rating}</span>
                </div>
              )}

              {/* Price and Button */}
              <div className="mt-auto pt-4 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <p className="text-xs text-slate-400 mb-0.5">Prix</p>
                  <span className="font-bold text-lg text-[#0055A4]">
                    {formation.price === 0 ? "Gratuit" : `${formation.price?.toLocaleString("fr-FR")} $`}
                  </span>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    handleViewFormation(formation.id)
                  }}
                  className="px-5 py-2.5 bg-gradient-to-r from-[#0055A4] to-[#0066cc] text-white text-sm font-semibold rounded-xl shadow-md shadow-[#0055A4]/20 hover:shadow-lg hover:-translate-y-0.5 transition-all"
                >
                  Voir
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Mobile View All Button */}
      <div className="mt-8 text-center md:hidden">
        <button
          onClick={() => navigate("/catalogues")}
          className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[#0055A4] to-[#0066cc] text-white font-bold rounded-xl shadow-lg shadow-[#0055A4]/20 hover:shadow-xl transition-all"
        >
          Voir toutes les formations
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  )
}
