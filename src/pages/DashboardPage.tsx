"use client"

import { useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { useAuth } from "../hooks/useAuth"

export default function DashboardPage() {
  const { user, loading } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    if (loading) return

    if (user?.role_id === 2) {
      navigate("/dashboard/entreprise", { replace: true })
    } else if (user?.role_id === 1) {
      navigate("/dashboard/particulier", { replace: true })
    } else {
      navigate("/", { replace: true })
    }
  }, [user, loading, navigate])

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-slate-50 via-white to-blue-50">
      <div className="text-center">
        <div className="relative mb-8">
          <div className="w-20 h-20 border-4 border-[#0055A4]/20 border-t-[#0055A4] rounded-full animate-spin mx-auto" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-10 h-10 bg-gradient-to-br from-[#0055A4] to-[#F58220] rounded-full animate-pulse shadow-lg" />
          </div>
        </div>
        <p className="text-slate-600 font-semibold text-lg">Redirection en cours...</p>
        <p className="text-slate-400 text-sm mt-2">Préparation de votre espace personnel</p>
      </div>
    </div>
  )
}
