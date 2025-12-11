"use client"

import { useState, useEffect } from "react"
import { Menu, X, LogOut, User, ChevronDown, LayoutDashboard } from "lucide-react"
import { Link, useNavigate, useLocation } from "react-router-dom"
import { useAuth } from "../hooks/useAuth"

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false)
  const { isAuthenticated, user, logout } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const handleLogout = async () => {
    await logout()
    navigate("/login")
    setIsMobileMenuOpen(false)
    setIsUserMenuOpen(false)
  }

  const isActive = (path: string) => {
    if (path === "/") {
      return location.pathname === "/"
    }
    return location.pathname.startsWith(path)
  }

  const navLinks = [
    { path: "/", label: "Accueil" },
    { path: "/catalogue", label: "Catalogue" },
  ]

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        isScrolled
          ? "bg-white/95 backdrop-blur-lg border-b border-slate-200/80 shadow-sm"
          : "bg-white/80 backdrop-blur-sm border-b border-transparent"
      }`}
    >
      <div className="container flex items-center justify-between px-4 md:px-6 h-16 md:h-18">
        {/* Logo - Design amélioré */}
        <Link to="/homepage" className="flex items-center gap-1 group">
          <img src="/logo.png" alt="Logo" className="h-20 object-contain" />
          <div className="flex flex-col">
            <span className="text-lg font-bold tracking-tight text-slate-900 leading-none">PNFC</span>
            <span className="text-[10px] font-medium text-slate-500 leading-none hidden sm:block mt-0.5">
              Plateforme Nationale de Formation Congolaise
            </span>
          </div>
        </Link>

        {/* Navigation Desktop - Plus spacieuse et élégante */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`relative px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                isActive(link.path)
                  ? "text-[#0055A4] bg-[#0055A4]/5"
                  : "text-slate-600 hover:text-[#0055A4] hover:bg-slate-50"
              }`}
            >
              {link.label}
              {isActive(link.path) && (
                <span className="absolute bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-[#0055A4] rounded-full" />
              )}
            </Link>
          ))}
        </nav>

        {/* Actions utilisateur - Design plus professionnel */}
        <div className="flex items-center gap-3">
          {isAuthenticated ? (
            <div className="relative">
              <button
                onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                className="flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-slate-100 transition-colors"
              >
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#0055A4] to-[#004080] text-white flex items-center justify-center font-semibold text-sm shadow-sm">
                  {user?.name?.charAt(0).toUpperCase() || "U"}
                </div>
                <span className="hidden lg:block font-medium text-slate-700 text-sm">{user?.name?.split(" ")[0]}</span>
                <ChevronDown
                  className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${isUserMenuOpen ? "rotate-180" : ""}`}
                />
              </button>

              {/* Dropdown Menu - Plus élégant */}
              {isUserMenuOpen && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setIsUserMenuOpen(false)} />
                  <div className="absolute right-0 mt-2 w-64 bg-white rounded-xl shadow-xl border border-slate-200 z-50 overflow-hidden animate-fadeIn">
                    <div className="p-4 bg-gradient-to-br from-slate-50 to-white border-b border-slate-100">
                      <p className="font-semibold text-slate-900">{user?.name}</p>
                      <p className="text-sm text-slate-500 mt-0.5">{user?.email}</p>
                      {user?.role && (
                        <span className="inline-block mt-2 px-2.5 py-1 text-xs font-semibold bg-[#0055A4] text-white rounded-full">
                          {user.role.name}
                        </span>
                      )}
                    </div>
                    <div className="py-2">
                      <Link
                        to="/dashboard"
                        onClick={() => setIsUserMenuOpen(false)}
                        className="flex items-center gap-3 px-4 py-2.5 text-sm text-slate-700 hover:bg-[#0055A4]/5 hover:text-[#0055A4] transition-colors"
                      >
                        <LayoutDashboard className="w-4 h-4" />
                        Tableau de bord
                      </Link>
                      <Link
                        to="/profile"
                        onClick={() => setIsUserMenuOpen(false)}
                        className="flex items-center gap-3 px-4 py-2.5 text-sm text-slate-700 hover:bg-[#0055A4]/5 hover:text-[#0055A4] transition-colors"
                      >
                        <User className="w-4 h-4" />
                        Mon profil
                      </Link>
                    </div>
                    <div className="border-t border-slate-100 py-2">
                      <button
                        onClick={handleLogout}
                        className="flex items-center gap-3 w-full px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors"
                      >
                        <LogOut className="w-4 h-4" />
                        Déconnexion
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                to="/login"
                className="hidden sm:inline-flex px-4 py-2 text-sm font-semibold text-[#0055A4] hover:bg-[#0055A4]/5 rounded-lg transition-all duration-200"
              >
                Connexion
              </Link>
              <Link
                to="/register"
                className="inline-flex px-4 py-2.5 text-sm font-semibold text-white bg-[#0055A4] hover:bg-[#004080] rounded-lg transition-all duration-200 shadow-sm hover:shadow-md hover:shadow-[#0055A4]/20"
              >
                S'inscrire
              </Link>
            </div>
          )}

          {/* Menu Mobile Button */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-slate-100 transition-colors"
            aria-label="Menu mobile"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-5 h-5 text-slate-700" /> : <Menu className="w-5 h-5 text-slate-700" />}
          </button>
        </div>
      </div>

      {/* Menu Mobile - Design amélioré */}
      {isMobileMenuOpen && (
        <nav className="md:hidden border-t border-slate-200 bg-white animate-fadeIn">
          <div className="container mx-auto px-4 py-4 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`block px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                  isActive(link.path) ? "bg-[#0055A4]/5 text-[#0055A4]" : "text-slate-600 hover:bg-slate-50"
                }`}
              >
                {link.label}
              </Link>
            ))}

            <div className="my-3 border-t border-slate-100" />

            {isAuthenticated ? (
              <>
                <Link
                  to="/dashboard"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors"
                >
                  <LayoutDashboard className="w-4 h-4" />
                  Tableau de bord
                </Link>
                <Link
                  to="/profile"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors"
                >
                  <User className="w-4 h-4" />
                  Mon profil
                </Link>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-3 w-full px-4 py-3 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50 transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  Déconnexion
                </button>
              </>
            ) : (
              <div className="space-y-2 pt-2">
                <Link
                  to="/login"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block px-4 py-3 rounded-lg text-sm font-semibold text-[#0055A4] border border-[#0055A4] text-center hover:bg-[#0055A4]/5 transition-colors"
                >
                  Connexion
                </Link>
                <Link
                  to="/register"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block px-4 py-3 rounded-lg text-sm font-semibold text-white bg-[#0055A4] text-center hover:bg-[#004080] transition-colors"
                >
                  S'inscrire
                </Link>
              </div>
            )}
          </div>
        </nav>
      )}
    </header>
  )
}
