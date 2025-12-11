"use client"

import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { useAuth } from "../hooks/useAuth"
import { useProfile } from "../hooks/useProfile"
import { Header } from "../components/Header"
import { Footer } from "../components/Footer"
import { AvatarUpload } from "../components/AvatarUpload"
import { ProfileForm } from "../components/ProfileForm"
import { LogOut, Calendar, MapPin, Award, BookOpen, Shield, Mail, Phone, User, Sparkles } from "lucide-react"
import toast from "react-hot-toast"

export default function ProfilePage() {
  const navigate = useNavigate()
  const { logout, isAuthenticated } = useAuth()
  const { user, loading, updateProfile, updatePassword, uploadAvatar } = useProfile()
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false)

  useEffect(() => {
    if (!isAuthenticated) {
      navigate("/login")
    }
  }, [isAuthenticated, navigate])

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-white to-blue-50">
        <div className="text-center">
          <div className="relative">
            <div className="w-16 h-16 border-4 border-[#0055A4]/20 border-t-[#0055A4] rounded-full animate-spin mx-auto" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-6 h-6 bg-gradient-to-br from-[#0055A4] to-[#F58220] rounded-full animate-pulse" />
            </div>
          </div>
          <p className="text-slate-500 mt-4 font-medium">Chargement de votre profil...</p>
        </div>
      </div>
    )
  }

  const handleLogout = async () => {
    try {
      await logout()
      toast.success("Déconnexion réussie!")
      navigate("/")
    } catch {
      toast.error("Erreur lors de la déconnexion")
    }
  }

  const getAge = () => {
    if (!user.date_naissance) return null
    const birthDate = new Date(user.date_naissance)
    const today = new Date()
    let age = today.getFullYear() - birthDate.getFullYear()
    const monthDiff = today.getMonth() - birthDate.getMonth()
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--
    }
    return age
  }

  const age = getAge()

  const statCards = [
    { icon: BookOpen, label: "Formations", value: 0, color: "#0055A4", gradient: "from-[#0055A4] to-[#003d7a]" },
    { icon: Award, label: "Certificats", value: 0, color: "#059669", gradient: "from-emerald-500 to-emerald-600" },
    { icon: Calendar, label: "En cours", value: 0, color: "#0284c7", gradient: "from-sky-500 to-sky-600" },
    { icon: MapPin, label: "Complétées", value: 0, color: "#F58220", gradient: "from-[#F58220] to-[#d96f10]" },
  ]

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-slate-50 via-white to-blue-50/30">
      <Header />

      <main className="flex-grow py-8 md:py-12">
        <div className="container mx-auto px-4 md:px-6 max-w-6xl">
          <div className="mb-10">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-gradient-to-br from-[#0055A4] to-[#F58220] rounded-xl flex items-center justify-center">
                <User className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-3xl md:text-4xl font-bold text-slate-900">Mon Profil</h1>
            </div>
            <p className="text-slate-500 ml-[52px]">
              Gérez vos informations personnelles et vos paramètres de sécurité
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Sidebar */}
            <div className="lg:col-span-1 space-y-6">
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-slate-200/60 p-6 shadow-lg shadow-slate-200/50">
                <AvatarUpload
                  currentAvatar={user.avatar_url}
                  userName={user.name}
                  onUpload={uploadAvatar}
                  loading={loading}
                />

                <div className="mt-6 pt-6 border-t border-slate-100 space-y-4">
                  <div className="flex items-center gap-3 p-3 bg-gradient-to-r from-[#0055A4]/5 to-transparent rounded-xl">
                    <div className="w-9 h-9 bg-[#0055A4]/10 rounded-lg flex items-center justify-center">
                      <Sparkles className="w-4 h-4 text-[#0055A4]" />
                    </div>
                    <div>
                      <label className="text-xs font-medium text-slate-400 uppercase tracking-wide">Rôle</label>
                      <p className="text-sm font-semibold text-slate-900 capitalize">
                        {user.role?.name || "Utilisateur"}
                      </p>
                    </div>
                  </div>

                  {age && (
                    <div className="flex items-center gap-3 p-3 bg-slate-50/50 rounded-xl">
                      <div className="w-9 h-9 bg-slate-100 rounded-lg flex items-center justify-center">
                        <Calendar className="w-4 h-4 text-slate-600" />
                      </div>
                      <div>
                        <label className="text-xs font-medium text-slate-400 uppercase tracking-wide">Âge</label>
                        <p className="text-sm font-semibold text-slate-900">{age} ans</p>
                      </div>
                    </div>
                  )}

                  {user.phone && (
                    <div className="flex items-center gap-3 p-3 bg-slate-50/50 rounded-xl">
                      <div className="w-9 h-9 bg-slate-100 rounded-lg flex items-center justify-center">
                        <Phone className="w-4 h-4 text-slate-600" />
                      </div>
                      <div>
                        <label className="text-xs font-medium text-slate-400 uppercase tracking-wide">Téléphone</label>
                        <p className="text-sm font-semibold text-slate-900">{user.phone}</p>
                      </div>
                    </div>
                  )}

                  {user.email && (
                    <div className="flex items-center gap-3 p-3 bg-slate-50/50 rounded-xl">
                      <div className="w-9 h-9 bg-slate-100 rounded-lg flex items-center justify-center">
                        <Mail className="w-4 h-4 text-slate-600" />
                      </div>
                      <div>
                        <label className="text-xs font-medium text-slate-400 uppercase tracking-wide">Email</label>
                        <p className="text-sm font-semibold text-slate-900 break-all">{user.email}</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <button
                onClick={() => setShowLogoutConfirm(true)}
                className="w-full flex items-center justify-center gap-2 px-4 py-3.5 bg-red-50 hover:bg-red-100 text-red-600 rounded-xl font-semibold transition-all duration-300 border border-red-200/50 hover:border-red-300 hover:shadow-md hover:shadow-red-100"
              >
                <LogOut className="w-4 h-4" />
                Se déconnecter
              </button>
            </div>

            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Profile Form */}
              <ProfileForm
                user={user}
                loading={loading}
                onUpdateProfile={updateProfile}
                onUpdatePassword={updatePassword}
              />

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {statCards.map((stat, index) => (
                  <div
                    key={index}
                    className="group bg-white/80 backdrop-blur-sm rounded-xl border border-slate-200/60 p-4 text-center hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-default"
                  >
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-3 bg-gradient-to-br ${stat.gradient} shadow-lg group-hover:scale-110 transition-transform duration-300`}
                    >
                      <stat.icon className="w-6 h-6 text-white" />
                    </div>
                    <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
                    <p className="text-xs text-slate-500 mt-1 font-medium">{stat.label}</p>
                  </div>
                ))}
              </div>

              <div className="bg-gradient-to-br from-[#0055A4]/5 via-white to-[#F58220]/5 rounded-2xl p-6 border border-[#0055A4]/10 shadow-lg shadow-[#0055A4]/5">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-11 h-11 bg-gradient-to-br from-[#0055A4] to-[#004080] rounded-xl flex items-center justify-center shadow-lg">
                    <Shield className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900">Informations du compte</h3>
                    <p className="text-xs text-slate-500">Données de votre compte</p>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-white/60 rounded-xl p-4 border border-slate-100">
                    <span className="text-xs font-medium text-slate-400 uppercase tracking-wide">Identifiant</span>
                    <p className="font-bold text-slate-900 text-lg mt-1">#{user.id}</p>
                  </div>
                  <div className="bg-white/60 rounded-xl p-4 border border-slate-100">
                    <span className="text-xs font-medium text-slate-400 uppercase tracking-wide">Membre depuis</span>
                    <p className="font-bold text-slate-900 text-lg mt-1">
                      {user.created_at
                        ? new Date(user.created_at).toLocaleDateString("fr-FR", { month: "short", year: "numeric" })
                        : "N/A"}
                    </p>
                  </div>
                  <div className="bg-white/60 rounded-xl p-4 border border-slate-100">
                    <span className="text-xs font-medium text-slate-400 uppercase tracking-wide">Mise à jour</span>
                    <p className="font-bold text-slate-900 text-lg mt-1">
                      {user.updated_at
                        ? new Date(user.updated_at).toLocaleDateString("fr-FR", { month: "short", year: "numeric" })
                        : "N/A"}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {showLogoutConfirm && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl p-6 max-w-sm w-full animate-in fade-in zoom-in-95 duration-200">
            <div className="w-14 h-14 bg-red-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <LogOut className="w-7 h-7 text-red-600" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 text-center mb-2">Confirmer la déconnexion</h3>
            <p className="text-slate-500 text-center mb-6">
              Êtes-vous sûr de vouloir vous déconnecter de votre compte?
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowLogoutConfirm(false)}
                className="flex-1 px-4 py-3 border border-slate-200 text-slate-700 rounded-xl font-semibold hover:bg-slate-50 transition-all"
              >
                Annuler
              </button>
              <button
                onClick={handleLogout}
                className="flex-1 px-4 py-3 bg-red-600 hover:bg-red-700 text-white rounded-xl font-semibold transition-all shadow-lg shadow-red-600/25 hover:shadow-red-600/40"
              >
                Déconnecter
              </button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  )
}
