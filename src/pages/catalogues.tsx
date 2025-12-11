"use client"

import { useState } from "react"
import { Header } from "../components/Header"
import { Footer } from "../components/Footer"
import { Catalog } from "../components/Catalog"
import { SearchSection } from "../components/SearchSection"
import { Filters } from "../components/Filters"
import { useSearchFilters } from "../hooks/useSearchFilters"
import { useFetch } from "../hooks/useFetch"
import { ChevronLeft, ChevronRight, BookOpen } from "lucide-react"

interface Formation {
  id: number
  title: string
  description: string
  image_url?: string
  resume?: string
  provider?: string
  location?: string
  type?: string
  level?: string
  certificate?: boolean
  price?: number
  duree?: string
  category?: string
  entreprise?: {
    id: number
    name: string
    logo?: string
  }
  entreprise_name?: string
  instructor?: string
  rating?: number
  reviews_count?: number
  created_at?: string
  updated_at?: string
}

const ITEMS_PER_PAGE = 12

function Catalogue() {
  const {
    data: response,
    loading,
    error,
  } = useFetch<Formation[] | { data: Formation[] }>({
    url: "/formations",
  })

  const formations = Array.isArray(response) ? response : (response as { data?: Formation[] })?.data || []
  const allFormations = formations || []
  const { filters, updateFilter, resetFilters, filteredFormations } = useSearchFilters(allFormations)

  const [currentPage, setCurrentPage] = useState(1)
  const totalPages = Math.ceil(filteredFormations.length / ITEMS_PER_PAGE)
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE
  const paginatedFormations = filteredFormations.slice(startIndex, startIndex + ITEMS_PER_PAGE)

  const handleFilterChange = (key: keyof typeof filters, value: unknown) => {
    updateFilter(key, value)
    setCurrentPage(1)
  }

  const handleReset = () => {
    resetFilters()
    setCurrentPage(1)
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Header />

      <main className="flex-grow">
        {/* Hero Section */}
        <div className="bg-gradient-to-br from-[#0055A4] to-[#004080] py-16 md:py-20">
          <div className="container mx-auto px-4 md:px-6 text-center">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/10 backdrop-blur-sm rounded-full text-sm text-white/90 font-medium mb-6">
              <BookOpen className="w-4 h-4" />
              Plus de 500 formations disponibles
            </span>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-black text-white mb-4 tracking-tight">
              Trouvez votre prochaine compétence
            </h1>
            <p className="text-lg text-white/80 max-w-2xl mx-auto">
              Explorez un monde de possibilités avec notre catalogue de formations conçues pour vous.
            </p>
          </div>
        </div>

        {/* Content */}
        <div className="container mx-auto px-4 md:px-6 py-8 md:py-12">
          {/* Search Section */}
          <SearchSection
            filters={filters}
            onSearchChange={(search) => handleFilterChange("search", search)}
            resultCount={filteredFormations.length}
          />

          {/* Main Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Sidebar Filters */}
            <div className="lg:col-span-1">
              <Filters
                filters={filters}
                formations={allFormations}
                onFilterChange={handleFilterChange}
                onReset={handleReset}
              />
            </div>

            {/* Catalog Grid */}
            <div className="lg:col-span-3">
              {loading ? (
                <div className="flex flex-col items-center justify-center py-16">
                  <div className="relative mb-4">
                    <div className="w-14 h-14 border-4 border-[#0055A4]/20 border-t-[#0055A4] rounded-full animate-spin" />
                  </div>
                  <p className="text-slate-600 font-medium">Chargement des formations...</p>
                </div>
              ) : error ? (
                <div className="flex flex-col items-center justify-center py-16">
                  <div className="w-16 h-16 bg-red-100 rounded-2xl flex items-center justify-center mb-4">
                    <span className="text-2xl">!</span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">Erreur de chargement</h3>
                  <p className="text-slate-500 text-center max-w-md">{error}</p>
                </div>
              ) : filteredFormations.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-16">
                  <div className="w-20 h-20 bg-slate-100 rounded-2xl flex items-center justify-center mb-6">
                    <BookOpen className="w-10 h-10 text-slate-400" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">Aucune formation trouvée</h3>
                  <p className="text-slate-500 text-center max-w-md mb-6">
                    {allFormations.length === 0
                      ? "Aucune formation disponible pour le moment"
                      : "Essayez d'ajuster vos filtres ou votre recherche"}
                  </p>
                  {allFormations.length > 0 && (
                    <button
                      onClick={handleReset}
                      className="px-6 py-3 bg-[#0055A4] hover:bg-[#004080] text-white rounded-xl font-semibold transition-all shadow-lg shadow-[#0055A4]/20"
                    >
                      Réinitialiser les filtres
                    </button>
                  )}
                </div>
              ) : (
                <>
                  {/* Formations Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                    <Catalog formations={paginatedFormations} filters={filters} />
                  </div>

                  {/* Pagination */}
                  {totalPages > 1 && (
                    <div className="mt-12 flex justify-center">
                      <nav className="inline-flex items-center gap-1 bg-white rounded-xl border border-slate-200 p-1.5 shadow-sm">
                        <button
                          onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                          disabled={currentPage === 1}
                          className="flex items-center justify-center w-10 h-10 rounded-lg text-slate-500 hover:bg-slate-100 disabled:opacity-50 disabled:pointer-events-none transition-colors"
                          aria-label="Page précédente"
                        >
                          <ChevronLeft className="w-5 h-5" />
                        </button>

                        {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                          let page = i + 1
                          if (totalPages > 5 && currentPage > 3) {
                            page = currentPage - 2 + i
                          }
                          if (page > totalPages) return null
                          return (
                            <button
                              key={page}
                              onClick={() => setCurrentPage(page)}
                              className={`flex items-center justify-center w-10 h-10 rounded-lg text-sm font-semibold transition-all ${
                                currentPage === page
                                  ? "bg-[#0055A4] text-white shadow-md"
                                  : "text-slate-600 hover:bg-slate-100"
                              }`}
                              aria-label={`Page ${page}`}
                            >
                              {page}
                            </button>
                          )
                        })}

                        <button
                          onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                          disabled={currentPage === totalPages}
                          className="flex items-center justify-center w-10 h-10 rounded-lg text-slate-500 hover:bg-slate-100 disabled:opacity-50 disabled:pointer-events-none transition-colors"
                          aria-label="Page suivante"
                        >
                          <ChevronRight className="w-5 h-5" />
                        </button>
                      </nav>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default Catalogue
