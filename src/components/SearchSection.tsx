"use client"

import { Search } from "lucide-react"
import type { SearchFilters } from "../hooks/useSearchFilters"

interface SearchSectionProps {
  filters: SearchFilters
  onSearchChange: (search: string) => void
  resultCount: number
}

export function SearchSection({ filters, onSearchChange, resultCount }: SearchSectionProps) {
  return (
    <div className="mb-8">
      <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
        <div className="flex flex-col md:flex-row gap-4 items-center">
          {/* Search Input */}
          <div className="relative flex-grow w-full">
            <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
              <Search className="w-5 h-5 text-slate-400" />
            </div>
            <input
              type="search"
              value={filters.search}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Rechercher par titre, compétence ou formateur..."
              className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-[#0055A4] focus:ring-2 focus:ring-[#0055A4]/20 outline-none transition-all"
            />
          </div>

          {/* Results Count */}
          <div className="flex-shrink-0">
            <div
              className={`px-4 py-2 rounded-full text-sm font-semibold ${
                resultCount > 0 ? "bg-[#0055A4]/10 text-[#0055A4]" : "bg-red-100 text-red-600"
              }`}
            >
              {resultCount > 0 ? (
                <>
                  {resultCount} résultat{resultCount > 1 ? "s" : ""}
                </>
              ) : (
                "Aucun résultat"
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
