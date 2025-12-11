"use client"

import { useState } from "react"
import { Users, Clock, Award, Sparkles, Shield, CheckCircle2 } from "lucide-react"
import toast from "react-hot-toast"

interface EnrollmentFormProps {
  formationId: number
  title: string
  price: number
  instructor: string
  duration: string
  level: string
  enrolledCount?: number
}

export function EnrollmentForm({
  formationId,
  title,
  price,
  instructor,
  duration,
  level,
  enrolledCount = 0,
}: EnrollmentFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [agreed, setAgreed] = useState(false)

  const handleEnroll = async () => {
    if (!agreed) {
      toast.error("Veuillez accepter les conditions d'utilisation")
      return
    }

    setIsSubmitting(true)
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500))
      toast.success("Inscription réussie! Accédez à la formation depuis votre tableau de bord.")
    } catch (error) {
      toast.error("Erreur lors de l'inscription")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="p-6">
      <div className="mb-6 pb-6 border-b border-slate-100">
        <div className="flex items-center gap-2 mb-3">
          <Sparkles className="w-4 h-4 text-[#F58220]" />
          <p className="text-slate-500 text-sm font-medium">Prix de la formation</p>
        </div>
        <div className="flex items-baseline gap-2 mb-2">
          <span className="text-4xl font-black bg-gradient-to-r from-[#0055A4] to-[#0066cc] bg-clip-text text-transparent">
            {price === 0 ? "Gratuit" : `${price.toLocaleString("fr-FR")}`}
          </span>
          {price > 0 && <span className="text-xl font-semibold text-slate-400">FC</span>}
        </div>
        <p className="text-slate-400 text-sm">Paiement unique • Accès à vie</p>
      </div>

      <div className="space-y-4 mb-6">
        <div className="flex items-center gap-4 p-3 bg-gradient-to-r from-[#0055A4]/5 to-transparent rounded-xl">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#0055A4] to-[#0066cc] flex items-center justify-center shadow-md shadow-[#0055A4]/20">
            <Award className="w-5 h-5 text-white" />
          </div>
          <div>
            <p className="text-xs text-slate-500 font-medium">Niveau</p>
            <p className="font-semibold text-slate-900">{level}</p>
          </div>
        </div>

        <div className="flex items-center gap-4 p-3 bg-gradient-to-r from-emerald-500/5 to-transparent rounded-xl">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-600 flex items-center justify-center shadow-md shadow-emerald-500/20">
            <Clock className="w-5 h-5 text-white" />
          </div>
          <div>
            <p className="text-xs text-slate-500 font-medium">Durée</p>
            <p className="font-semibold text-slate-900">{duration}</p>
          </div>
        </div>

        <div className="flex items-center gap-4 p-3 bg-gradient-to-r from-[#F58220]/5 to-transparent rounded-xl">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#F58220] to-[#ff9a40] flex items-center justify-center shadow-md shadow-[#F58220]/20">
            <Users className="w-5 h-5 text-white" />
          </div>
          <div>
            <p className="text-xs text-slate-500 font-medium">Étudiants inscrits</p>
            <p className="font-semibold text-slate-900">{enrolledCount.toLocaleString("fr-FR")} participants</p>
          </div>
        </div>
      </div>

      {/* Instructor */}
      <div className="mb-6 p-4 bg-slate-50 rounded-xl border border-slate-100">
        <p className="text-xs text-slate-500 font-medium mb-1">Instructeur</p>
        <p className="font-bold text-slate-900">{instructor}</p>
      </div>

      <label className="flex items-start gap-3 mb-6 cursor-pointer group">
        <div className="relative mt-0.5">
          <input
            type="checkbox"
            checked={agreed}
            onChange={(e) => setAgreed(e.target.checked)}
            className="sr-only peer"
          />
          <div
            className={`w-5 h-5 rounded-md border-2 transition-all flex items-center justify-center ${
              agreed ? "bg-[#0055A4] border-[#0055A4]" : "border-slate-300 group-hover:border-[#0055A4]"
            }`}
          >
            {agreed && <CheckCircle2 className="w-3.5 h-3.5 text-white" />}
          </div>
        </div>
        <span className="text-sm text-slate-600 leading-relaxed">
          J'accepte les{" "}
          <a href="#" className="text-[#0055A4] font-semibold hover:underline">
            conditions d'utilisation
          </a>{" "}
          et la{" "}
          <a href="#" className="text-[#0055A4] font-semibold hover:underline">
            politique de confidentialité
          </a>
        </span>
      </label>

      <button
        onClick={handleEnroll}
        disabled={isSubmitting || !agreed}
        className={`w-full py-4 px-6 rounded-xl font-bold text-lg transition-all flex items-center justify-center gap-3 ${
          agreed
            ? "bg-gradient-to-r from-[#0055A4] to-[#0066cc] text-white shadow-lg shadow-[#0055A4]/30 hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0"
            : "bg-slate-100 text-slate-400 cursor-not-allowed"
        }`}
      >
        {isSubmitting ? (
          <>
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            Inscription en cours...
          </>
        ) : (
          "S'inscrire maintenant"
        )}
      </button>

      <div className="mt-4 p-4 bg-gradient-to-r from-emerald-50 to-emerald-100/50 rounded-xl border border-emerald-200 flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-emerald-500 flex items-center justify-center flex-shrink-0 shadow-md shadow-emerald-500/20">
          <Shield className="w-5 h-5 text-white" />
        </div>
        <div>
          <p className="text-emerald-800 font-bold text-sm">Garantie satisfait ou remboursé</p>
          <p className="text-emerald-600 text-xs">30 jours pour changer d'avis</p>
        </div>
      </div>
    </div>
  )
}
