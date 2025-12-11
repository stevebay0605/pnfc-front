"use client"

import { useNavigate, Link } from "react-router-dom"
import { useAuth } from "../../hooks/useAuth"
import { useDashboardStats, type DashboardStats } from "../../hooks/useDashboardStats"
import { Header } from "../../components/Header"
import { Footer } from "../../components/Footer"
import React from "react"
import {
  BookOpen,
  Users,
  TrendingUp,
  DollarSign,
  ArrowRight,
  BarChart3,
  Settings,
  Plus,
  Calendar,
  Building2,
  Sparkles,
} from "lucide-react"

export default function EnterprisePage() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const { stats, loading } = useDashboardStats("enterprise")

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("fr-FR", {
      style: "currency",
      currency: "XAF",
      minimumFractionDigits: 0,
    }).format(value)
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-white to-blue-50">
        <div className="text-center">
          <div className="relative">
            <div className="w-16 h-16 border-4 border-[#0055A4]/20 border-t-[#0055A4] rounded-full animate-spin mx-auto" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-6 h-6 bg-gradient-to-br from-[#0055A4] to-[#F58220] rounded-full animate-pulse" />
            </div>
          </div>
          <p className="text-slate-500 mt-4 font-medium">Chargement du tableau de bord...</p>
        </div>
      </div>
    )
  }

  const dashboardStats = stats as DashboardStats

  const statCards = [
    {
      label: "Formations",
      value: dashboardStats?.totalFormations || 0,
      icon: BookOpen,
      gradient: "from-[#0055A4] to-[#003d7a]",
      bgLight: "bg-[#0055A4]/10",
      subtitle: "Créées",
    },
    {
      label: "Apprenants",
      value: dashboardStats?.totalUsers || 0,
      icon: Users,
      gradient: "from-[#F58220] to-[#d96f10]",
      bgLight: "bg-[#F58220]/10",
      subtitle: "Inscrits",
    },
    {
      label: "Inscriptions",
      value: dashboardStats?.totalEnrolments || 0,
      icon: TrendingUp,
      gradient: "from-emerald-500 to-emerald-600",
      bgLight: "bg-emerald-100",
      subtitle: "Total",
    },
    {
      label: "Revenus",
      value: formatCurrency(dashboardStats?.totalRevenue || 0),
      icon: DollarSign,
      gradient: "from-sky-500 to-sky-600",
      bgLight: "bg-sky-100",
      subtitle: "Générés",
      isText: true,
    },
  ]

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-slate-50 via-white to-blue-50/30">
      <Header />

      <main className="flex-grow">
        <div className="container mx-auto px-4 md:px-6 py-8 md:py-12 max-w-7xl">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-10">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <div className="w-12 h-12 bg-gradient-to-br from-[#0055A4] to-[#F58220] rounded-xl flex items-center justify-center shadow-lg shadow-[#0055A4]/25">
                  <Building2 className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-2xl md:text-3xl font-bold text-slate-900">Tableau de bord</h1>
                  <p className="text-slate-500 text-sm">
                    Bienvenue, <span className="font-semibold text-[#0055A4]">{user?.name}</span>
                  </p>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="px-4 py-2.5 bg-white/80 backdrop-blur-sm rounded-xl border border-slate-200/60 text-sm shadow-sm">
                <span className="text-slate-400">Dernière connexion:</span>{" "}
                <span className="font-semibold text-slate-700">{new Date().toLocaleDateString("fr-FR")}</span>
              </div>
              <Link
                to="/enterprise/formations/create"
                className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-[#0055A4] to-[#004080] hover:from-[#004080] hover:to-[#003060] text-white rounded-xl font-semibold transition-all shadow-lg shadow-[#0055A4]/25 hover:shadow-[#0055A4]/40 hover:-translate-y-0.5"
              >
                <Plus className="w-4 h-4" />
                <span className="hidden sm:inline">Nouvelle formation</span>
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-10">
            {statCards.map((stat, index) => (
              <div
                key={index}
                className="group bg-white/80 backdrop-blur-sm rounded-2xl border border-slate-200/60 p-5 md:p-6 hover:shadow-xl hover:border-transparent transition-all duration-300 hover:-translate-y-1"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm font-medium text-slate-500">{stat.label}</span>
                  <div
                    className={`w-11 h-11 bg-gradient-to-br ${stat.gradient} rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}
                  >
                    <stat.icon className="w-5 h-5 text-white" />
                  </div>
                </div>
                <p className={`${stat.isText ? "text-xl" : "text-3xl"} font-bold text-slate-900 mb-1`}>{stat.value}</p>
                <p className="text-xs text-slate-400 font-medium">{stat.subtitle}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5 mb-10">
            {[
              {
                to: "/enterprise/formations",
                icon: BookOpen,
                title: "Mes Formations",
                desc: "Gérer le catalogue",
                gradient: "from-[#0055A4] to-[#003d7a]",
              },
              {
                to: "/enterprise/statistiques",
                icon: BarChart3,
                title: "Statistiques",
                desc: "Analyser les performances",
                gradient: "from-emerald-500 to-emerald-600",
              },
              {
                to: "/enterprise/formateurs",
                icon: Users,
                title: "Formateurs",
                desc: "Gérer l'équipe",
                gradient: "from-[#F58220] to-[#d96f10]",
              },
              {
                to: "/enterprise/profil",
                icon: Settings,
                title: "Paramètres",
                desc: "Profil structure",
                gradient: "from-sky-500 to-sky-600",
              },
            ].map((link, index) => (
              <Link
                key={index}
                to={link.to}
                className="group flex items-center gap-4 p-5 bg-white/80 backdrop-blur-sm rounded-2xl border border-slate-200/60 hover:border-transparent hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-br ${link.gradient} shadow-lg group-hover:scale-110 transition-transform duration-300`}
                >
                  <link.icon className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-slate-900 group-hover:text-[#0055A4] transition-colors">
                    {link.title}
                  </h3>
                  <p className="text-sm text-slate-500">{link.desc}</p>
                </div>
                <ArrowRight className="w-5 h-5 text-slate-300 group-hover:text-[#0055A4] group-hover:translate-x-1 transition-all flex-shrink-0" />
              </Link>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
            {/* Top Formations */}
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-slate-200/60 p-6 shadow-lg shadow-slate-200/50">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-[#0055A4] to-[#F58220] rounded-xl flex items-center justify-center">
                    <Sparkles className="w-5 h-5 text-white" />
                  </div>
                  <h2 className="text-lg font-bold text-slate-900">Top formations</h2>
                </div>
                <Link
                  to="/enterprise/formations"
                  className="text-sm text-[#0055A4] font-semibold hover:text-[#F58220] transition-colors flex items-center gap-1 group"
                >
                  Voir tout
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
              <div className="space-y-3">
                {dashboardStats?.topFormations?.slice(0, 5).map((formation, index: number) => (
                  <div
                    key={formation.id}
                    onClick={() => navigate(`/formation/${formation.id}`)}
                    className="flex items-center gap-4 p-3 rounded-xl hover:bg-slate-50 cursor-pointer transition-all group border border-transparent hover:border-slate-200"
                  >
                    <div className="w-9 h-9 bg-gradient-to-br from-[#0055A4] to-[#F58220] text-white rounded-lg flex items-center justify-center font-bold text-sm shadow-md">
                      {index + 1}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-slate-900 truncate group-hover:text-[#0055A4] transition-colors">
                        {formation.title}
                      </p>
                      <p className="text-sm text-slate-500">{formation.enrollments} inscriptions</p>
                    </div>
                    <div className="flex items-center gap-1 text-emerald-500 bg-emerald-50 px-2 py-1 rounded-lg">
                      <TrendingUp className="w-4 h-4" />
                    </div>
                  </div>
                )) || (
                  <div className="text-center py-10">
                    <div className="w-14 h-14 bg-slate-100 rounded-2xl flex items-center justify-center mx-auto mb-3">
                      <BookOpen className="w-7 h-7 text-slate-400" />
                    </div>
                    <p className="text-slate-500 font-medium">Aucune formation pour le moment</p>
                    <p className="text-sm text-slate-400 mt-1">Créez votre première formation</p>
                  </div>
                )}
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-slate-200/60 p-6 shadow-lg shadow-slate-200/50">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl flex items-center justify-center">
                    <Calendar className="w-5 h-5 text-white" />
                  </div>
                  <h2 className="text-lg font-bold text-slate-900">Activité récente</h2>
                </div>
                <span className="text-xs text-slate-400 bg-slate-100 px-3 py-1 rounded-full font-medium">
                  7 derniers jours
                </span>
              </div>
              <div className="space-y-3">
                {[
                  {
                    text: "Nouvelle inscription à 'Développement Web'",
                    time: "Il y a 2h",
                    icon: Users,
                    color: "from-[#0055A4] to-[#003d7a]",
                  },
                  {
                    text: "Formation 'Marketing Digital' mise à jour",
                    time: "Il y a 5h",
                    icon: BookOpen,
                    color: "from-[#F58220] to-[#d96f10]",
                  },
                  {
                    text: "Paiement reçu - 50,000 FCFA",
                    time: "Hier",
                    icon: DollarSign,
                    color: "from-emerald-500 to-emerald-600",
                  },
                  {
                    text: "Nouveau formateur ajouté",
                    time: "Il y a 2j",
                    icon: Users,
                    color: "from-sky-500 to-sky-600",
                  },
                ].map((activity, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-3 p-3 rounded-xl hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-200"
                  >
                    <div
                      className={`w-9 h-9 bg-gradient-to-br ${activity.color} rounded-lg flex items-center justify-center flex-shrink-0 shadow-md`}
                    >
                      <activity.icon className="w-4 h-4 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-slate-700 font-medium">{activity.text}</p>
                      <p className="text-xs text-slate-400 mt-0.5">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-8 bg-gradient-to-r from-[#0055A4] via-[#004080] to-[#003060] rounded-2xl p-6 md:p-8 text-white overflow-hidden relative">
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#F58220]/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full blur-2xl translate-y-1/2 -translate-x-1/2" />
            <div className="relative flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-white/10 backdrop-blur-sm rounded-2xl flex items-center justify-center border border-white/20">
                  <Calendar className="w-7 h-7" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-1">Planifiez vos prochaines sessions</h3>
                  <p className="text-white/70">Créez des formations et gérez votre calendrier en un clic</p>
                </div>
              </div>
              <Link
                to="/enterprise/formations/create"
                className="flex items-center gap-2 px-6 py-3.5 bg-white text-[#0055A4] rounded-xl font-semibold hover:bg-slate-100 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5"
              >
                <Plus className="w-5 h-5" />
                Créer une formation
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
