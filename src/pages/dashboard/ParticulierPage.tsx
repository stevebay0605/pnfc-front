"use client"

import { useNavigate, Link } from "react-router-dom"
import { useAuth } from "../../hooks/useAuth"
import { useRoleName } from "../../hooks/useRoleName"
import { useDashboardStats, type UserStats } from "../../hooks/useDashboardStats"
import { Header } from "../../components/Header"
import { Footer } from "../../components/Footer"
import {
  LogOut,
  BookOpen,
  Award,
  Clock,
  TrendingUp,
  User,
  ArrowRight,
  Target,
  GraduationCap,
  Sparkles,
} from "lucide-react"
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

export default function ParticulierPage() {
  const { user, logout } = useAuth()
  const { roleName } = useRoleName(user?.role_id)
  const navigate = useNavigate()
  const { stats, loading } = useDashboardStats("user")

  const handleLogout = async () => {
    await logout()
    navigate("/login")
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
          <p className="text-slate-500 mt-4 font-medium">Chargement de votre espace...</p>
        </div>
      </div>
    )
  }

  const userStats = stats as UserStats

  const totalFormations = (userStats?.enrolledFormations || 0) + (userStats?.completedFormations || 0)
  const progressPercent = totalFormations > 0 ? ((userStats?.completedFormations || 0) / totalFormations) * 100 : 0

  const statCards = [
    {
      label: "En cours",
      value: userStats?.enrolledFormations || 0,
      icon: BookOpen,
      gradient: "from-[#0055A4] to-[#003d7a]",
    },
    {
      label: "Complétées",
      value: userStats?.completedFormations || 0,
      icon: TrendingUp,
      gradient: "from-emerald-500 to-emerald-600",
    },
    {
      label: "Certificats",
      value: userStats?.certificates || 0,
      icon: Award,
      gradient: "from-[#F58220] to-[#d96f10]",
    },
    {
      label: "Heures",
      value: `${userStats?.hoursLearned || 0}h`,
      icon: Clock,
      gradient: "from-sky-500 to-sky-600",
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
                  <GraduationCap className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-2xl md:text-3xl font-bold text-slate-900">Mon espace apprenant</h1>
                  <p className="text-slate-500 text-sm">
                    Bienvenue, <span className="font-semibold text-[#0055A4]">{user?.name}</span>
                  </p>
                </div>
              </div>
            </div>
            <Link
              to="/catalogue"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-[#0055A4] to-[#004080] hover:from-[#004080] hover:to-[#003060] text-white rounded-xl font-semibold transition-all shadow-lg shadow-[#0055A4]/25 hover:shadow-[#0055A4]/40 hover:-translate-y-0.5"
            >
              <BookOpen className="w-4 h-4" />
              Explorer les formations
            </Link>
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
                <p className="text-3xl font-bold text-slate-900">{stat.value}</p>
              </div>
            ))}
          </div>

          {/* Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
            <div className="lg:col-span-2 bg-white/80 backdrop-blur-sm rounded-2xl border border-slate-200/60 p-6 shadow-lg shadow-slate-200/50">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-gradient-to-br from-[#0055A4] to-[#F58220] rounded-xl flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-white" />
                </div>
                <h2 className="text-lg font-bold text-slate-900">Progression mensuelle</h2>
              </div>
              <ResponsiveContainer width="100%" height={280}>
                <AreaChart data={userStats?.enrollmentsByMonth || []}>
                  <defs>
                    <linearGradient id="colorEnrollments" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#0055A4" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#0055A4" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="month" stroke="#94a3b8" fontSize={12} />
                  <YAxis stroke="#94a3b8" fontSize={12} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#fff",
                      border: "none",
                      borderRadius: "12px",
                      boxShadow: "0 10px 40px -10px rgba(0,0,0,0.15)",
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="enrollments"
                    stroke="#0055A4"
                    strokeWidth={3}
                    fillOpacity={1}
                    fill="url(#colorEnrollments)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-slate-200/60 p-6 shadow-lg shadow-slate-200/50">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl flex items-center justify-center">
                  <Target className="w-5 h-5 text-white" />
                </div>
                <h2 className="text-lg font-bold text-slate-900">Progression globale</h2>
              </div>

              <div className="space-y-6">
                {/* Circular Progress */}
                <div className="flex items-center justify-center">
                  <div className="relative w-36 h-36">
                    <svg className="w-full h-full transform -rotate-90">
                      <circle cx="72" cy="72" r="60" stroke="#e2e8f0" strokeWidth="12" fill="none" />
                      <circle
                        cx="72"
                        cy="72"
                        r="60"
                        stroke="url(#progressGradient)"
                        strokeWidth="12"
                        fill="none"
                        strokeLinecap="round"
                        strokeDasharray={`${progressPercent * 3.77} 377`}
                        className="transition-all duration-1000"
                      />
                      <defs>
                        <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="#0055A4" />
                          <stop offset="100%" stopColor="#F58220" />
                        </linearGradient>
                      </defs>
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                        <span className="text-3xl font-bold text-slate-900">{Math.round(progressPercent)}%</span>
                        <span className="block text-xs text-slate-500 font-medium mt-1">Complété</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Progress Bars */}
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-slate-600 font-medium">Formations terminées</span>
                      <span className="font-bold text-[#0055A4]">
                        {userStats?.completedFormations || 0}/{totalFormations}
                      </span>
                    </div>
                    <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-[#0055A4] to-[#F58220] rounded-full transition-all duration-500"
                        style={{ width: `${progressPercent}%` }}
                      />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-slate-600 font-medium">Certificats obtenus</span>
                      <span className="font-bold text-[#F58220]">{userStats?.certificates || 0}</span>
                    </div>
                    <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-[#F58220] to-[#d96f10] rounded-full transition-all duration-500"
                        style={{ width: `${Math.min(((userStats?.certificates || 0) / 5) * 100, 100)}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8 mt-8">
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-slate-200/60 p-6 shadow-lg shadow-slate-200/50">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-[#0055A4] to-[#F58220] rounded-2xl flex items-center justify-center text-white text-2xl font-bold shadow-lg">
                  {user?.name?.charAt(0).toUpperCase() || "U"}
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-lg">{user?.name}</h3>
                  <p className="text-sm text-slate-500">{roleName || user?.role?.name || "Apprenant"}</p>
                </div>
              </div>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between py-3 border-b border-slate-100">
                  <span className="text-slate-500">Email</span>
                  <span className="text-slate-900 font-medium truncate ml-4 max-w-[150px]">{user?.email}</span>
                </div>
                <div className="flex justify-between py-3">
                  <span className="text-slate-500">Genre</span>
                  <span className="text-slate-900 font-medium">
                    {user?.genre === "M" ? "Masculin" : user?.genre === "F" ? "Féminin" : "Non spécifié"}
                  </span>
                </div>
              </div>
              <Link
                to="/profile"
                className="mt-5 flex items-center justify-center gap-2 w-full py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 font-semibold hover:bg-slate-100 hover:border-slate-300 transition-all"
              >
                <User className="w-4 h-4" />
                Modifier le profil
              </Link>
            </div>

            <div className="lg:col-span-2 bg-white/80 backdrop-blur-sm rounded-2xl border border-slate-200/60 p-6 shadow-lg shadow-slate-200/50">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 bg-gradient-to-br from-[#F58220] to-[#d96f10] rounded-xl flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <h2 className="text-lg font-bold text-slate-900">Actions rapides</h2>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { to: "/catalogue", icon: BookOpen, label: "Formations", gradient: "from-[#0055A4] to-[#003d7a]" },
                  { to: "/profile", icon: User, label: "Mon profil", gradient: "from-[#F58220] to-[#d96f10]" },
                  { to: "/", icon: Target, label: "Accueil", gradient: "from-sky-500 to-sky-600" },
                  {
                    to: "/catalogue",
                    icon: TrendingUp,
                    label: "Parcours",
                    gradient: "from-emerald-500 to-emerald-600",
                  },
                ].map((action, index) => (
                  <Link
                    key={index}
                    to={action.to}
                    className="group flex items-center gap-3 p-4 rounded-xl border border-slate-200/60 hover:border-transparent hover:shadow-lg transition-all duration-300 bg-white/50 hover:-translate-y-0.5"
                  >
                    <div
                      className={`w-11 h-11 rounded-xl flex items-center justify-center bg-gradient-to-br ${action.gradient} shadow-lg group-hover:scale-110 transition-transform duration-300`}
                    >
                      <action.icon className="w-5 h-5 text-white" />
                    </div>
                    <span className="font-semibold text-slate-700 group-hover:text-slate-900">{action.label}</span>
                    <ArrowRight className="w-4 h-4 text-slate-300 ml-auto group-hover:translate-x-1 group-hover:text-[#0055A4] transition-all" />
                  </Link>
                ))}
              </div>
              <button
                onClick={handleLogout}
                className="mt-5 flex items-center justify-center gap-2 w-full py-3.5 bg-red-50 hover:bg-red-100 text-red-600 rounded-xl font-semibold transition-all border border-red-200/50 hover:border-red-300 hover:shadow-md"
              >
                <LogOut className="w-4 h-4" />
                Déconnexion
              </button>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
