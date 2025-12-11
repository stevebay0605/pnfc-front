"use client"

import { useState, useEffect } from "react"
import { useParams, useNavigate } from "react-router-dom"
import { Header } from "../components/Header"
import { Footer } from "../components/Footer"
import {
  Star,
  MapPin,
  Clock,
  Users,
  Award,
  ArrowLeft,
  Share2,
  Heart,
  Check,
  BookOpen,
  Play,
  Calendar,
  GraduationCap,
  Shield,
  ChevronRight,
  Sparkles,
} from "lucide-react"
import { useFetch } from "../hooks/useFetch"
import { ReviewsSection } from "../components/FormationDetail/ReviewsSection"
import { EnrollmentForm } from "../components/FormationDetail/EnrollmentForm"
import { RelatedFormations } from "../components/FormationDetail/RelatedFormations"
import toast from "react-hot-toast"

interface Formation {
  id: number
  title: string
  description: string
  image_url?: string
  image_couverture?: string
  resume?: string
  provider?: string
  entreprise?: {
    id: number
    name: string
    logo?: string
  }
  entreprise_name?: string
  location?: string
  city?: {
    id: number
    name: string
  }
  city_id?: number
  type?: string
  level?: string
  certificate?: boolean
  price?: number
  duree?: string
  category?: string
  sector?: string
  detailed_description?: string
  objectives?: string[] | string
  prerequisites?: string[] | string
  programme?: string
  program?: string[]
  instructor?: string
  rating?: number
  reviews_count?: number
  enrolled_count?: number
  created_at?: string
  updated_at?: string
}

function FormationDetailPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const [isFavorite, setIsFavorite] = useState(false)
  const [activeTab, setActiveTab] = useState<"overview" | "program" | "reviews">("overview")

  const {
    data: response,
    loading: isLoading,
    error,
  } = useFetch<Formation | { data: Formation }>({
    url: `/formations/${id}`,
  })

  const formation = response
    ? Array.isArray(response)
      ? response[0]
      : (response as { data?: Formation })?.data || (response as Formation)
    : null

  useEffect(() => {
    if (!isLoading && (error || !formation)) {
      toast.error("Formation non trouvée")
      navigate("/catalogue")
    }
  }, [isLoading, error, formation, navigate])

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col bg-gradient-to-b from-slate-50 to-white">
        <Header />
        <div className="flex-grow flex items-center justify-center">
          <div className="text-center">
            <div className="relative w-20 h-20 mx-auto mb-6">
              <div className="absolute inset-0 rounded-full border-4 border-[#0055A4]/10"></div>
              <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-[#0055A4] animate-spin"></div>
              <div className="absolute inset-3 rounded-full bg-gradient-to-br from-[#0055A4] to-[#F58220] flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-white" />
              </div>
            </div>
            <p className="text-slate-700 font-semibold text-lg">Chargement de la formation...</p>
            <p className="text-slate-500 text-sm mt-1">Veuillez patienter</p>
          </div>
        </div>
        <Footer />
      </div>
    )
  }

  if (!formation) {
    return (
      <div className="min-h-screen flex flex-col bg-gradient-to-b from-slate-50 to-white">
        <Header />
        <div className="flex-grow flex items-center justify-center px-4">
          <div className="text-center max-w-md">
            <div className="w-24 h-24 bg-gradient-to-br from-slate-100 to-slate-200 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-inner">
              <BookOpen className="w-12 h-12 text-slate-400" />
            </div>
            <h2 className="text-2xl font-bold text-slate-900 mb-3">Formation non trouvée</h2>
            <p className="text-slate-600 mb-8">La formation que vous recherchez n'existe pas ou a été supprimée.</p>
            <button
              onClick={() => navigate("/catalogues")}
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[#0055A4] to-[#0066cc] text-white rounded-xl font-semibold shadow-lg shadow-[#0055A4]/20 hover:shadow-xl hover:-translate-y-0.5 transition-all"
            >
              <ArrowLeft className="w-5 h-5" />
              Retour au catalogue
            </button>
          </div>
        </div>
        <Footer />
      </div>
    )
  }

  const handleShare = () => {
    const url = window.location.href
    if (navigator.share) {
      navigator.share({ title: formation.title, text: formation.description, url })
    } else {
      navigator.clipboard.writeText(url)
      toast.success("Lien copié!")
    }
  }

  const handleFavorite = () => {
    setIsFavorite(!isFavorite)
    toast.success(isFavorite ? "Retiré des favoris" : "Ajouté aux favoris")
  }

  const tabs = [
    { id: "overview", label: "Vue d'ensemble", icon: BookOpen },
    { id: "program", label: "Programme", icon: GraduationCap },
    { id: "reviews", label: `Avis (${formation.reviews_count || 0})`, icon: Star },
  ]

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-slate-50 to-white">
      <Header />

      <main className="flex-grow">
        <div className="relative bg-gradient-to-br from-[#0055A4] via-[#004080] to-[#003366] overflow-hidden">
          {/* Background pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#F58220] rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>
          </div>

          <div className="container mx-auto px-4 md:px-6 py-6">
            {/* Back Navigation */}
            <button
              onClick={() => navigate("/catalogues")}
              className="inline-flex items-center gap-2 text-white/80 hover:text-white font-medium transition-colors mb-8 group"
            >
              <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
              <span>Retour au catalogue</span>
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center pb-12">
              {/* Content */}
              <div className="text-white">
                <div className="flex flex-wrap items-center gap-3 mb-4">
                  {formation.category && (
                    <span className="px-4 py-1.5 bg-white/20 backdrop-blur-sm text-white text-sm font-semibold rounded-full border border-white/20">
                      {formation.category}
                    </span>
                  )}
                  {formation.certificate && (
                    <span className="px-4 py-1.5 bg-[#F58220] text-white text-sm font-semibold rounded-full flex items-center gap-1.5 shadow-lg shadow-[#F58220]/30">
                      <Award className="w-4 h-4" />
                      Certifiante
                    </span>
                  )}
                </div>

                <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 leading-tight">{formation.title}</h1>

                <p className="text-white/80 text-lg leading-relaxed mb-8 max-w-xl">
                  {formation.resume || formation.description?.substring(0, 150) + "..."}
                </p>

                {/* Rating & Provider */}
                <div className="flex flex-wrap items-center gap-6 mb-8">
                  {formation.rating && (
                    <div className="flex items-center gap-2">
                      <div className="flex items-center gap-0.5">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-5 h-5 ${
                              i < Math.floor(formation.rating || 0) ? "fill-[#F58220] text-[#F58220]" : "text-white/30"
                            }`}
                          />
                        ))}
                      </div>
                      <span className="font-bold text-white">{formation.rating?.toFixed(1)}</span>
                      <span className="text-white/60">({formation.reviews_count || 0} avis)</span>
                    </div>
                  )}
                  <div className="flex items-center gap-2 text-white/80">
                    <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                      <GraduationCap className="w-4 h-4" />
                    </div>
                    <span className="font-medium">
                      {formation.entreprise?.name || formation.entreprise_name || formation.provider || "PNFC"}
                    </span>
                  </div>
                </div>

                {/* Quick Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {[
                    { icon: Clock, label: "Durée", value: formation.duree || "Non spécifié" },
                    { icon: MapPin, label: "Lieu", value: formation.city?.name || formation.location || "En ligne" },
                    { icon: Users, label: "Type", value: formation.type || "Formation" },
                    { icon: Award, label: "Niveau", value: formation.level || "Tous niveaux" },
                  ].map((item, index) => (
                    <div key={index} className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/10">
                      <item.icon className="w-5 h-5 text-[#F58220] mb-2" />
                      <p className="text-white/60 text-xs font-medium mb-1">{item.label}</p>
                      <p className="text-white font-semibold text-sm">{item.value}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Hero Image */}
              <div className="relative">
                <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-black/30 border-4 border-white/10">
                  <img
                    src={
                      formation.image_url ||
                      formation.image_couverture ||
                      "/placeholder.svg?height=400&width=600&query=formation professionnelle" ||
                      "/placeholder.svg"
                    }
                    alt={formation.title}
                    className="w-full h-72 md:h-80 lg:h-96 object-cover"
                  />
                  {/* Play button overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                    <button className="w-20 h-20 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-xl hover:scale-110 transition-transform">
                      <Play className="w-8 h-8 text-[#0055A4] ml-1" fill="currentColor" />
                    </button>
                  </div>
                </div>
                {/* Decorative elements */}
                <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-[#F58220] rounded-2xl -z-10 opacity-50"></div>
                <div className="absolute -top-4 -left-4 w-16 h-16 bg-white/20 rounded-xl -z-10"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="container mx-auto px-4 md:px-6 -mt-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column */}
            <div className="lg:col-span-2 space-y-8">
              <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-lg shadow-slate-200/50">
                <div className="flex border-b border-slate-200 bg-slate-50/50">
                  {tabs.map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id as typeof activeTab)}
                      className={`flex-1 flex items-center justify-center gap-2 px-6 py-4 text-sm font-semibold transition-all relative ${
                        activeTab === tab.id
                          ? "text-[#0055A4] bg-white"
                          : "text-slate-500 hover:text-slate-700 hover:bg-white/50"
                      }`}
                    >
                      <tab.icon className="w-4 h-4" />
                      <span className="hidden sm:inline">{tab.label}</span>
                      {activeTab === tab.id && (
                        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#0055A4] to-[#F58220]"></div>
                      )}
                    </button>
                  ))}
                </div>

                <div className="p-6 md:p-8">
                  {activeTab === "overview" && (
                    <div className="space-y-10 animate-fadeIn">
                      {/* Description */}
                      <div>
                        <h2 className="text-2xl font-bold text-slate-900 mb-4 flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#0055A4] to-[#0066cc] flex items-center justify-center shadow-lg shadow-[#0055A4]/20">
                            <Sparkles className="w-5 h-5 text-white" />
                          </div>
                          À propos de cette formation
                        </h2>
                        <p className="text-slate-600 text-lg leading-relaxed">
                          {formation.detailed_description || formation.description}
                        </p>
                      </div>

                      {/* Objectives */}
                      {formation.objectives && (
                        <div>
                          <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-600 flex items-center justify-center shadow-lg shadow-emerald-500/20">
                              <Check className="w-5 h-5 text-white" />
                            </div>
                            Ce que vous apprendrez
                          </h2>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {(Array.isArray(formation.objectives)
                              ? formation.objectives
                              : typeof formation.objectives === "string"
                                ? formation.objectives.split("\n").filter((o) => o.trim())
                                : []
                            ).map((objective, index) => (
                              <div
                                key={index}
                                className="flex gap-4 p-4 bg-gradient-to-r from-emerald-50 to-transparent rounded-xl border border-emerald-100 hover:border-emerald-200 transition-colors"
                              >
                                <div className="w-6 h-6 rounded-full bg-emerald-500 flex items-center justify-center flex-shrink-0 shadow-sm">
                                  <Check className="w-3.5 h-3.5 text-white" />
                                </div>
                                <span className="text-slate-700 font-medium">{objective}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Prerequisites */}
                      {formation.prerequisites && (
                        <div>
                          <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-amber-600 flex items-center justify-center shadow-lg">
                              <Shield className="w-5 h-5 text-white" />
                            </div>
                            Prérequis
                          </h2>
                          <div className="bg-amber-50/50 rounded-xl border border-amber-100 p-6">
                            <ul className="space-y-3">
                              {(Array.isArray(formation.prerequisites)
                                ? formation.prerequisites
                                : typeof formation.prerequisites === "string"
                                  ? formation.prerequisites.split("\n").filter((p) => p.trim())
                                  : []
                              ).map((prerequisite, index) => (
                                <li key={index} className="flex items-start gap-3 text-slate-700">
                                  <ChevronRight className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
                                  <span>{prerequisite}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {activeTab === "program" && (
                    <div className="animate-fadeIn">
                      <h2 className="text-2xl font-bold text-slate-900 mb-8 flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#0055A4] to-[#F58220] flex items-center justify-center shadow-lg">
                          <GraduationCap className="w-5 h-5 text-white" />
                        </div>
                        Programme détaillé
                      </h2>

                      {formation.programme || formation.program ? (
                        <div className="space-y-4">
                          {(formation.programme
                            ? formation.programme.split("\n").filter((l) => l.trim())
                            : formation.program || []
                          ).map((item, index) => (
                            <div
                              key={index}
                              className="group flex items-start gap-5 p-5 bg-slate-50 rounded-xl hover:bg-gradient-to-r hover:from-[#0055A4]/5 hover:to-transparent border border-transparent hover:border-[#0055A4]/10 transition-all"
                            >
                              <div className="w-12 h-12 bg-gradient-to-br from-[#0055A4] to-[#0066cc] text-white rounded-xl flex items-center justify-center flex-shrink-0 font-bold text-lg shadow-lg shadow-[#0055A4]/20 group-hover:scale-110 transition-transform">
                                {index + 1}
                              </div>
                              <div className="flex-1 pt-2">
                                <p className="text-slate-800 font-semibold text-lg">{item}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="text-center py-12 text-slate-500">
                          <GraduationCap className="w-12 h-12 mx-auto mb-4 opacity-50" />
                          <p>Le programme détaillé sera bientôt disponible.</p>
                        </div>
                      )}
                    </div>
                  )}

                  {activeTab === "reviews" && <ReviewsSection formationId={formation.id} />}
                </div>
              </div>
            </div>

            {/* Right Column - Sticky Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 space-y-6">
                <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-lg shadow-slate-200/50">
                  <EnrollmentForm
                    formationId={formation.id}
                    title={formation.title}
                    price={formation.price || 0}
                    instructor={formation.instructor || "Instructeur à confirmer"}
                    duration={formation.duree || "Non spécifié"}
                    level={formation.level || "Tous niveaux"}
                    enrolledCount={formation.enrolled_count || formation.reviews_count || 0}
                  />
                </div>

                <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-lg shadow-slate-200/50">
                  <div className="flex gap-3">
                    <button
                      onClick={handleShare}
                      className="flex-1 flex items-center justify-center gap-2 px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 font-semibold hover:bg-slate-100 hover:border-slate-300 transition-all group"
                    >
                      <Share2 className="w-5 h-5 group-hover:scale-110 transition-transform" />
                      Partager
                    </button>
                    <button
                      onClick={handleFavorite}
                      className={`flex-1 flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl font-semibold transition-all group ${
                        isFavorite
                          ? "bg-gradient-to-r from-red-500 to-pink-500 text-white shadow-lg shadow-red-500/20"
                          : "bg-slate-50 border border-slate-200 text-slate-700 hover:bg-slate-100 hover:border-slate-300"
                      }`}
                    >
                      <Heart
                        className={`w-5 h-5 group-hover:scale-110 transition-transform ${isFavorite ? "fill-white" : ""}`}
                      />
                      Favoris
                    </button>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-[#0055A4]/5 via-[#0055A4]/10 to-[#F58220]/5 rounded-2xl p-6 border border-[#0055A4]/10">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#0055A4] to-[#F58220] flex items-center justify-center shadow-lg flex-shrink-0">
                      <Users className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 mb-2">Besoin d'aide?</h4>
                      <p className="text-sm text-slate-600 mb-3">
                        Notre équipe est disponible pour répondre à vos questions.
                      </p>
                      <a
                        href="mailto:support@pnfc.cd"
                        className="inline-flex items-center gap-2 text-[#0055A4] font-semibold hover:text-[#F58220] transition-colors"
                      >
                        support@pnfc.cd
                        <ChevronRight className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-lg shadow-slate-200/50">
                  <h4 className="font-bold text-slate-900 mb-4">Cette formation inclut</h4>
                  <div className="space-y-3">
                    {[
                      { icon: Play, text: "Accès à vie aux contenus" },
                      { icon: Award, text: "Certificat de réussite" },
                      { icon: Users, text: "Support de la communauté" },
                      { icon: Calendar, text: "Mises à jour gratuites" },
                    ].map((feature, index) => (
                      <div key={index} className="flex items-center gap-3 text-slate-600">
                        <div className="w-8 h-8 rounded-lg bg-[#0055A4]/10 flex items-center justify-center">
                          <feature.icon className="w-4 h-4 text-[#0055A4]" />
                        </div>
                        <span className="text-sm font-medium">{feature.text}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Related Formations */}
          <div className="mt-16">
            <RelatedFormations currentFormationId={formation.id} category={formation.category} />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default FormationDetailPage
