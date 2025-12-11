"use client"

import type React from "react"

import { useState, useEffect, useMemo } from "react"
import { useNavigate, Link } from "react-router-dom"
import { useAuth } from "../hooks/useAuth"
import axiosInstance from "../api/axios"
import { Header } from "../components/Header"
import { Footer } from "../components/Footer"
import { User, Building2, Mail, Lock, Phone, ArrowRight, ArrowLeft, Upload, Check } from "lucide-react"
import toast from "react-hot-toast"

interface Role {
  id: number
  name: string
}

interface Country {
  id: number
  name: string
}

interface City {
  id: number
  name: string
  country_id: number
}

export default function RegisterPage() {
  const navigate = useNavigate()
  const { verifyOtp, error: authError } = useAuth()

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [roles, setRoles] = useState<Role[]>([])
  const [countries, setCountries] = useState<Country[]>([])
  const [cities, setCities] = useState<City[]>([])
  const [dataLoading, setDataLoading] = useState(true)
  const [viewState, setViewState] = useState("selection")
  const [entrepriseStep, setEntrepriseStep] = useState(1)
  const [isAgreed, setIsAgreed] = useState<boolean | null>(null)
  const [otp, setOtp] = useState("")
  const [selectedRoleName, setSelectedRoleName] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    role_id: "",
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    phone: "",
    entreprise_name: "",
    entreprise_sector: "",
    entreprise_adresse: "",
    entreprise_description: "",
    entreprise_country_id: "",
    entreprise_city_id: "",
    genre: "",
    date_naissance: "",
  })
  const [logoFile, setLogoFile] = useState<File | null>(null)
  const [documentsFiles, setDocumentsFiles] = useState<FileList | null>(null)

  useEffect(() => {
    const fetchData = async () => {
      try {
        setDataLoading(true)
        const [rolesRes, countriesRes, citiesRes] = await Promise.all([
          axiosInstance.get("/admin/roles"),
          axiosInstance.get("/admin/countries"),
          axiosInstance.get("/admin/cities"),
        ])
        setRoles(rolesRes.data)
        setCountries(countriesRes.data)
        setCities(citiesRes.data)
      } catch (err) {
        console.error("Erreur chargement données:", err)
        setError("Impossible de charger les données.")
      } finally {
        setDataLoading(false)
      }
    }
    fetchData()
  }, [])

  const availableCities = useMemo(() => {
    if (!formData.entreprise_country_id) return []
    return cities.filter((city) => city.country_id === Number(formData.entreprise_country_id))
  }, [cities, formData.entreprise_country_id])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => {
      const newData = { ...prev, [name]: value }
      if (name === "entreprise_country_id") {
        newData.entreprise_city_id = ""
      }
      return newData
    })
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, type: "logo" | "documents") => {
    if (e.target.files && e.target.files.length > 0) {
      if (type === "logo") setLogoFile(e.target.files[0])
      if (type === "documents") setDocumentsFiles(e.target.files)
    }
  }

  const handleRoleSelect = (roleKey: string) => {
    const role = roles.find((r) => r.name.toLowerCase().includes(roleKey.toLowerCase()))
    if (role) {
      setFormData((prev) => ({ ...prev, role_id: role.id.toString() }))
      setSelectedRoleName(roleKey)
      setViewState("form")
      setEntrepriseStep(1)
      setError("")
    } else {
      setError(`Le rôle "${roleKey}" est introuvable.`)
    }
  }

  const handleNextStep = () => {
    setError("")
    if (entrepriseStep === 1) {
      if (!formData.name || !formData.email || !formData.password || !formData.confirmPassword) {
        setError("Veuillez remplir tous les champs obligatoires.")
        return
      }
      if (formData.password !== formData.confirmPassword) {
        setError("Les mots de passe ne correspondent pas.")
        return
      }
    }
    if (entrepriseStep === 2) {
      if (!formData.entreprise_name) {
        setError("Le nom de l'entreprise est obligatoire.")
        return
      }
    }
    setEntrepriseStep((prev) => prev + 1)
  }

  const handlePrevStep = () => {
    setError("")
    setEntrepriseStep((prev) => prev - 1)
  }

  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setLoading(true)

    if (formData.password !== formData.confirmPassword) {
      const msg = "Les mots de passe ne correspondent pas"
      setError(msg)
      toast.error(msg)
      setLoading(false)
      return
    }

    try {
      const data = new FormData()
      data.append("role_id", formData.role_id)
      data.append("name", formData.name)
      data.append("email", formData.email)
      data.append("password", formData.password)
      data.append("password_confirmation", formData.confirmPassword)
      if (formData.phone) data.append("phone", formData.phone)

      if (selectedRoleName === "entreprise") {
        data.append("entreprise_name", formData.entreprise_name)
        if (formData.entreprise_sector) data.append("entreprise_sector", formData.entreprise_sector)
        if (formData.entreprise_adresse) data.append("entreprise_adresse", formData.entreprise_adresse)
        if (formData.entreprise_description) data.append("entreprise_description", formData.entreprise_description)
        if (formData.entreprise_country_id) data.append("entreprise_country_id", formData.entreprise_country_id)
        if (formData.entreprise_city_id) data.append("entreprise_city_id", formData.entreprise_city_id)
        if (logoFile) data.append("logo", logoFile)
        if (isAgreed && documentsFiles) {
          for (let i = 0; i < documentsFiles.length; i++) {
            data.append(`documents[${i}]`, documentsFiles[i])
          }
        }
      } else {
        if (formData.genre) data.append("genre", formData.genre)
        if (formData.date_naissance) data.append("date_naissance", formData.date_naissance)
      }

      const response = await axiosInstance.post("/register", data, {
        headers: { "Content-Type": "multipart/form-data" },
      })

      toast.success("Inscription réussie! Vérifiez votre email.")
      setViewState("otp")
      if (response.data.otp) console.log("OTP DEV:", response.data.otp)
    } catch (err) {
      console.error("Erreur inscription:", err)
      let errorMsg = "Erreur lors de l'inscription"
      if (err instanceof Error) {
        if ("response" in err && typeof err.response === "object" && err.response !== null && "data" in err.response) {
          const response = err.response as { data?: { message?: string } }
          errorMsg = response.data?.message || errorMsg
        } else {
          errorMsg = err.message
        }
      }
      setError(errorMsg)
      toast.error(errorMsg)
    } finally {
      setLoading(false)
    }
  }

  const handleOtpSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setLoading(true)
    try {
      await verifyOtp(formData.email, otp)
      toast.success("Email vérifié! Bienvenue!")
      navigate("/dashboard")
    } catch (err) {
      let errorMsg = "Code OTP invalide"
      if (err instanceof Error) {
        if ("response" in err && typeof err.response === "object" && err.response !== null && "data" in err.response) {
          const response = err.response as { data?: { message?: string } }
          errorMsg = response.data?.message || errorMsg
        } else {
          errorMsg = err.message
        }
      }
      setError(errorMsg)
      toast.error(errorMsg)
    } finally {
      setLoading(false)
    }
  }

  // OTP View
  if (viewState === "otp") {
    return (
      <div className="min-h-screen flex flex-col bg-slate-50">
        <Header />
        <main className="flex-grow flex items-center justify-center px-4 py-12">
          <div className="w-full max-w-md">
            <div className="bg-white rounded-2xl shadow-xl border border-slate-200 p-8 text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-[#0055A4] to-[#004080] rounded-2xl shadow-lg shadow-[#0055A4]/20 mb-6">
                <Mail className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-slate-900 mb-2">Vérifiez votre email</h2>
              <p className="text-slate-500 mb-6">
                Code envoyé à <span className="font-semibold text-slate-700">{formData.email}</span>
              </p>
              {error && (
                <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-xl">
                  <p className="text-sm text-red-600">{error}</p>
                </div>
              )}
              <form onSubmit={handleOtpSubmit}>
                <input
                  type="text"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  placeholder="------"
                  maxLength={6}
                  className="w-full mb-6 px-4 py-4 bg-slate-50 border border-slate-200 rounded-xl text-center text-2xl tracking-[0.5em] font-bold text-slate-900 focus:bg-white focus:border-[#0055A4] focus:ring-2 focus:ring-[#0055A4]/20 outline-none transition-all"
                />
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full flex items-center justify-center gap-2 bg-[#0055A4] hover:bg-[#004080] text-white py-4 rounded-xl font-semibold transition-all shadow-lg shadow-[#0055A4]/20 disabled:opacity-50"
                >
                  {loading ? "Validation..." : "Confirmer"}
                </button>
              </form>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Header />

      <main className="flex-grow flex items-center justify-center px-4 py-12 md:py-16">
        <div
          className={`w-full bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden transition-all duration-300 ${
            selectedRoleName === "entreprise" ? "max-w-2xl" : "max-w-lg"
          }`}
        >
          {/* Header */}
          <div className="px-8 pt-10 pb-6 text-center border-b border-slate-100">
            <h1 className="text-2xl md:text-3xl font-bold text-slate-900 mb-2">
              {viewState === "selection"
                ? "Bienvenue sur PNFC"
                : selectedRoleName === "entreprise"
                  ? "Compte Entreprise"
                  : "Créer un compte"}
            </h1>
            <p className="text-slate-500">
              {viewState === "selection"
                ? "Choisissez votre type de profil pour commencer"
                : "Remplissez les informations ci-dessous"}
            </p>
          </div>

          <div className="p-8">
            {(error || authError) && (
              <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl">
                <p className="text-sm text-red-600 font-medium">{error || authError}</p>
              </div>
            )}

            {/* Selection View */}
            {viewState === "selection" && (
              <div className="animate-fadeIn">
                {dataLoading ? (
                  <div className="py-12 flex justify-center">
                    <div className="w-10 h-10 border-4 border-[#0055A4]/20 border-t-[#0055A4] rounded-full animate-spin" />
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-4">
                    <button
                      onClick={() => handleRoleSelect("particulier")}
                      className="group flex flex-col items-center p-8 border-2 border-slate-200 rounded-2xl hover:border-[#0055A4] hover:bg-[#0055A4]/5 transition-all duration-300"
                    >
                      <div className="w-16 h-16 bg-[#0055A4]/10 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                        <User className="w-8 h-8 text-[#0055A4]" />
                      </div>
                      <span className="font-bold text-slate-900 group-hover:text-[#0055A4]">Particulier</span>
                      <span className="text-sm text-slate-500 mt-1">Apprenants individuels</span>
                    </button>
                    <button
                      onClick={() => handleRoleSelect("entreprise")}
                      className="group flex flex-col items-center p-8 border-2 border-slate-200 rounded-2xl hover:border-[#F58220] hover:bg-[#F58220]/5 transition-all duration-300"
                    >
                      <div className="w-16 h-16 bg-[#F58220]/10 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                        <Building2 className="w-8 h-8 text-[#F58220]" />
                      </div>
                      <span className="font-bold text-slate-900 group-hover:text-[#F58220]">Entreprise</span>
                      <span className="text-sm text-slate-500 mt-1">Organismes de formation</span>
                    </button>
                  </div>
                )}
                <div className="text-center mt-8 pt-6 border-t border-slate-100">
                  <span className="text-slate-500">Déjà membre ? </span>
                  <Link to="/login" className="text-[#0055A4] font-semibold hover:text-[#F58220] transition-colors">
                    Se connecter
                  </Link>
                </div>
              </div>
            )}

            {/* Form View */}
            {viewState === "form" && (
              <form onSubmit={handleRegisterSubmit} className="animate-fadeIn">
                {/* Particulier Form */}
                {selectedRoleName === "particulier" && (
                  <div className="space-y-5">
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">Nom complet</label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-[#0055A4] focus:ring-2 focus:ring-[#0055A4]/20 outline-none transition-all"
                        placeholder="Votre nom complet"
                      />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-2">Email</label>
                        <div className="relative">
                          <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                          <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-[#0055A4] focus:ring-2 focus:ring-[#0055A4]/20 outline-none transition-all"
                            placeholder="votre@email.com"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-2">Téléphone</label>
                        <div className="relative">
                          <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                          <input
                            type="tel"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-[#0055A4] focus:ring-2 focus:ring-[#0055A4]/20 outline-none transition-all"
                            placeholder="+242 XX XXX XXXX"
                          />
                        </div>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-2">Mot de passe</label>
                        <div className="relative">
                          <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                          <input
                            type="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            required
                            className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-[#0055A4] focus:ring-2 focus:ring-[#0055A4]/20 outline-none transition-all"
                            placeholder="Mot de passe"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-2">Confirmation</label>
                        <div className="relative">
                          <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                          <input
                            type="password"
                            name="confirmPassword"
                            value={formData.confirmPassword}
                            onChange={handleChange}
                            required
                            className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-[#0055A4] focus:ring-2 focus:ring-[#0055A4]/20 outline-none transition-all"
                            placeholder="Confirmer le mot de passe"
                          />
                        </div>
                      </div>
                    </div>
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full flex items-center justify-center gap-2 mt-6 bg-[#0055A4] hover:bg-[#004080] text-white py-4 rounded-xl font-semibold transition-all shadow-lg shadow-[#0055A4]/20 disabled:opacity-50"
                    >
                      {loading ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          <span>Création...</span>
                        </>
                      ) : (
                        <>
                          <span>Créer mon compte</span>
                          <ArrowRight className="w-5 h-5" />
                        </>
                      )}
                    </button>
                  </div>
                )}

                {/* Entreprise Form */}
                {selectedRoleName === "entreprise" && (
                  <div>
                    {/* Stepper */}
                    <div className="flex items-center justify-between mb-8 relative">
                      {[1, 2, 3].map((step) => (
                        <div key={step} className="flex flex-col items-center relative z-10">
                          <div
                            className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300 ${
                              entrepriseStep >= step
                                ? "bg-[#0055A4] text-white shadow-lg shadow-[#0055A4]/30"
                                : "bg-slate-200 text-slate-500"
                            }`}
                          >
                            {entrepriseStep > step ? <Check className="w-5 h-5" /> : step}
                          </div>
                          <span
                            className={`text-xs mt-2 font-semibold ${
                              entrepriseStep >= step ? "text-[#0055A4]" : "text-slate-400"
                            }`}
                          >
                            {step === 1 ? "Contact" : step === 2 ? "Entreprise" : "Documents"}
                          </span>
                        </div>
                      ))}
                      {/* Progress line */}
                      <div className="absolute top-5 left-0 w-full h-0.5 bg-slate-200 -z-0">
                        <div
                          className="h-full bg-[#0055A4] transition-all duration-300"
                          style={{ width: `${((entrepriseStep - 1) / 2) * 100}%` }}
                        />
                      </div>
                    </div>

                    {/* Step 1: Contact */}
                    {entrepriseStep === 1 && (
                      <div className="space-y-5 animate-fadeIn">
                        <div>
                          <label className="block text-sm font-semibold text-slate-700 mb-2">Nom du représentant</label>
                          <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-[#0055A4] focus:ring-2 focus:ring-[#0055A4]/20 outline-none transition-all"
                            placeholder="Nom complet du représentant"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-slate-700 mb-2">Email professionnel</label>
                          <div className="relative">
                            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                            <input
                              type="email"
                              name="email"
                              value={formData.email}
                              onChange={handleChange}
                              required
                              className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-[#0055A4] focus:ring-2 focus:ring-[#0055A4]/20 outline-none transition-all"
                              placeholder="contact@entreprise.com"
                            />
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-2">Mot de passe</label>
                            <input
                              type="password"
                              name="password"
                              value={formData.password}
                              onChange={handleChange}
                              required
                              className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-[#0055A4] focus:ring-2 focus:ring-[#0055A4]/20 outline-none transition-all"
                              placeholder="Mot de passe"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-2">Confirmation</label>
                            <input
                              type="password"
                              name="confirmPassword"
                              value={formData.confirmPassword}
                              onChange={handleChange}
                              required
                              className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-[#0055A4] focus:ring-2 focus:ring-[#0055A4]/20 outline-none transition-all"
                              placeholder="Confirmer"
                            />
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={handleNextStep}
                          className="w-full flex items-center justify-center gap-2 bg-[#0055A4] hover:bg-[#004080] text-white py-4 rounded-xl font-semibold transition-all shadow-lg shadow-[#0055A4]/20"
                        >
                          <span>Continuer</span>
                          <ArrowRight className="w-5 h-5" />
                        </button>
                      </div>
                    )}

                    {/* Step 2: Entreprise Info */}
                    {entrepriseStep === 2 && (
                      <div className="space-y-5 animate-fadeIn">
                        <div>
                          <label className="block text-sm font-semibold text-slate-700 mb-2">Nom de l'entreprise</label>
                          <input
                            type="text"
                            name="entreprise_name"
                            value={formData.entreprise_name}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-[#0055A4] focus:ring-2 focus:ring-[#0055A4]/20 outline-none transition-all"
                            placeholder="Nom de votre entreprise"
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-2">Pays</label>
                            <select
                              name="entreprise_country_id"
                              value={formData.entreprise_country_id}
                              onChange={handleChange}
                              className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-[#0055A4] focus:ring-2 focus:ring-[#0055A4]/20 outline-none transition-all"
                            >
                              <option value="">Sélectionner</option>
                              {countries.map((country) => (
                                <option key={country.id} value={country.id}>
                                  {country.name}
                                </option>
                              ))}
                            </select>
                          </div>
                          <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-2">Ville</label>
                            <select
                              name="entreprise_city_id"
                              value={formData.entreprise_city_id}
                              onChange={handleChange}
                              disabled={!formData.entreprise_country_id}
                              className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-[#0055A4] focus:ring-2 focus:ring-[#0055A4]/20 outline-none transition-all disabled:opacity-50"
                            >
                              <option value="">Sélectionner</option>
                              {availableCities.map((city) => (
                                <option key={city.id} value={city.id}>
                                  {city.name}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-slate-700 mb-2">Secteur d'activité</label>
                          <input
                            type="text"
                            name="entreprise_sector"
                            value={formData.entreprise_sector}
                            onChange={handleChange}
                            className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-[#0055A4] focus:ring-2 focus:ring-[#0055A4]/20 outline-none transition-all"
                            placeholder="Ex: Informatique, Santé, Education..."
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-slate-700 mb-2">Description</label>
                          <textarea
                            name="entreprise_description"
                            value={formData.entreprise_description}
                            onChange={handleChange}
                            rows={3}
                            className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-[#0055A4] focus:ring-2 focus:ring-[#0055A4]/20 outline-none transition-all resize-none"
                            placeholder="Décrivez brièvement votre entreprise..."
                          />
                        </div>
                        <div className="flex gap-3">
                          <button
                            type="button"
                            onClick={handlePrevStep}
                            className="flex-1 flex items-center justify-center gap-2 border-2 border-slate-200 text-slate-700 py-4 rounded-xl font-semibold hover:bg-slate-50 transition-all"
                          >
                            <ArrowLeft className="w-5 h-5" />
                            <span>Retour</span>
                          </button>
                          <button
                            type="button"
                            onClick={handleNextStep}
                            className="flex-1 flex items-center justify-center gap-2 bg-[#0055A4] hover:bg-[#004080] text-white py-4 rounded-xl font-semibold transition-all shadow-lg shadow-[#0055A4]/20"
                          >
                            <span>Continuer</span>
                            <ArrowRight className="w-5 h-5" />
                          </button>
                        </div>
                      </div>
                    )}

                    {/* Step 3: Documents */}
                    {entrepriseStep === 3 && (
                      <div className="space-y-5 animate-fadeIn">
                        <div>
                          <label className="block text-sm font-semibold text-slate-700 mb-2">
                            Logo de l'entreprise
                          </label>
                          <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-slate-300 rounded-xl cursor-pointer bg-slate-50 hover:bg-slate-100 hover:border-[#0055A4] transition-all">
                            <div className="flex flex-col items-center justify-center">
                              {logoFile ? (
                                <>
                                  <Check className="w-8 h-8 text-green-500 mb-2" />
                                  <p className="text-sm text-slate-600 font-medium">{logoFile.name}</p>
                                </>
                              ) : (
                                <>
                                  <Upload className="w-8 h-8 text-slate-400 mb-2" />
                                  <p className="text-sm text-slate-500">Cliquez pour télécharger</p>
                                </>
                              )}
                            </div>
                            <input
                              type="file"
                              className="hidden"
                              accept="image/*"
                              onChange={(e) => handleFileChange(e, "logo")}
                            />
                          </label>
                        </div>

                        <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
                          <div className="flex items-start gap-3">
                            <input
                              type="checkbox"
                              id="agree"
                              checked={isAgreed === true}
                              onChange={(e) => setIsAgreed(e.target.checked)}
                              className="mt-1 w-4 h-4 text-[#0055A4] border-slate-300 rounded focus:ring-[#0055A4]"
                            />
                            <label htmlFor="agree" className="text-sm text-slate-600">
                              J'accepte les conditions d'utilisation et la politique de confidentialité de PNFC.
                            </label>
                          </div>
                        </div>

                        <div className="flex gap-3">
                          <button
                            type="button"
                            onClick={handlePrevStep}
                            className="flex-1 flex items-center justify-center gap-2 border-2 border-slate-200 text-slate-700 py-4 rounded-xl font-semibold hover:bg-slate-50 transition-all"
                          >
                            <ArrowLeft className="w-5 h-5" />
                            <span>Retour</span>
                          </button>
                          <button
                            type="submit"
                            disabled={loading || !isAgreed}
                            className="flex-1 flex items-center justify-center gap-2 bg-[#0055A4] hover:bg-[#004080] text-white py-4 rounded-xl font-semibold transition-all shadow-lg shadow-[#0055A4]/20 disabled:opacity-50 disabled:cursor-not-allowed"
                          >
                            {loading ? (
                              <>
                                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                <span>Création...</span>
                              </>
                            ) : (
                              <>
                                <span>Créer le compte</span>
                                <Check className="w-5 h-5" />
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Back to selection */}
                {viewState === "form" && (
                  <div className="text-center mt-6 pt-6 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => {
                        setViewState("selection")
                        setSelectedRoleName(null)
                        setEntrepriseStep(1)
                      }}
                      className="text-slate-500 hover:text-[#0055A4] transition-colors text-sm"
                    >
                      Changer de type de compte
                    </button>
                  </div>
                )}
              </form>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
