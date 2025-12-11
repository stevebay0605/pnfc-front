"use client"

import type React from "react"

import { X, Filter, ChevronDown } from "lucide-react"
import type { SearchFilters } from "../hooks/useSearchFilters"
import type { Formation } from "../hooks/useSearchFilters"
import { useState } from "react"

interface FiltersProps {
  filters: SearchFilters
  formations: Formation[]
  onFilterChange: (key: keyof SearchFilters, value: unknown) => void
  onReset: () => void
}

export function Filters({ filters, formations, onFilterChange, onReset }: FiltersProps) {
  const [expandedSections, setExpandedSections] = useState<string[]>(["category", "level", "type"])

  const toggleSection = (section: string) => {
    setExpandedSections((prev) => (prev.includes(section) ? prev.filter((s) => s !== section) : [...prev, section]))
  }

  const getUniqueValues = (key: keyof Formation): string[] => {
    const values = formations
      .map((f) => f[key])
      .filter((v) => v !== undefined && v !== null && v !== "")
      .map((v) => String(v))
    return Array.from(new Set(values)).sort()
  }

  const categories = getUniqueValues("category")
  const levels = getUniqueValues("level")
  const locations = getUniqueValues("location")
  const durations = getUniqueValues("duree")

  const prices = formations
    .map((f) => f.price || 0)
    .filter((p) => p > 0)
    .sort((a, b) => a - b)
  const minPrice = prices[0] || 0
  const maxPrice = prices[prices.length - 1] || 100000

  const hasActiveFilters = Object.entries(filters).some(([key, value]) => {
    if (key === "priceMin") return value !== minPrice
    if (key === "priceMax") return value !== maxPrice
    if (key === "type") return value !== "all"
    if (key === "certificate") return value !== "all"
    return value !== ""
  })

  const FilterSection = ({
    title,
    id,
    children,
  }: {
    title: string
    id: string
    children: React.ReactNode
  }) => (
    <div className="border-b border-slate-100 last:border-0">
      <button onClick={() => toggleSection(id)} className="w-full flex items-center justify-between py-4 text-left">
        <span className="text-sm font-semibold text-slate-900">{title}</span>
        <ChevronDown
          className={`w-4 h-4 text-slate-400 transition-transform ${expandedSections.includes(id) ? "rotate-180" : ""}`}
        />
      </button>
      {expandedSections.includes(id) && <div className="pb-4">{children}</div>}
    </div>
  )

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden sticky top-20">
      {/* Header */}
      <div className="flex items-center justify-between p-5 border-b border-slate-100">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-[#0055A4]/10 rounded-lg flex items-center justify-center">
            <Filter className="w-4 h-4 text-[#0055A4]" />
          </div>
          <h2 className="font-bold text-slate-900">Filtres</h2>
        </div>
        {hasActiveFilters && (
          <button
            onClick={onReset}
            className="flex items-center gap-1 px-3 py-1.5 text-sm font-medium text-red-600 hover:bg-red-50 rounded-lg transition-colors"
          >
            <X className="w-4 h-4" />
            Effacer
          </button>
        )}
      </div>

      {/* Filters Content */}
      <div className="px-5">
        {/* Category */}
        {categories.length > 0 && (
          <FilterSection title="Catégorie" id="category">
            <select
              value={filters.category}
              onChange={(e) => onFilterChange("category", e.target.value)}
              className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-700 focus:border-[#0055A4] focus:ring-1 focus:ring-[#0055A4] outline-none transition-all"
            >
              <option value="">Toutes les catégories</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </FilterSection>
        )}

        {/* Level */}
        {levels.length > 0 && (
          <FilterSection title="Niveau" id="level">
            <select
              value={filters.level}
              onChange={(e) => onFilterChange("level", e.target.value)}
              className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-700 focus:border-[#0055A4] focus:ring-1 focus:ring-[#0055A4] outline-none transition-all"
            >
              <option value="">Tous les niveaux</option>
              {levels.map((level) => (
                <option key={level} value={level}>
                  {level}
                </option>
              ))}
            </select>
          </FilterSection>
        )}

        {/* Type */}
        <FilterSection title="Type de formation" id="type">
          <div className="space-y-2">
            {[
              { value: "all", label: "Tous" },
              { value: "online", label: "En ligne" },
              { value: "inperson", label: "Présentiel" },
              { value: "hybrid", label: "Hybride" },
            ].map((type) => (
              <label
                key={type.value}
                className={`flex items-center gap-3 px-3 py-2 rounded-lg cursor-pointer transition-colors ${
                  filters.type === type.value ? "bg-[#0055A4]/5 text-[#0055A4]" : "hover:bg-slate-50"
                }`}
              >
                <input
                  type="radio"
                  name="type"
                  value={type.value}
                  checked={filters.type === type.value}
                  onChange={(e) => onFilterChange("type", e.target.value)}
                  className="w-4 h-4 text-[#0055A4] border-slate-300 focus:ring-[#0055A4]"
                />
                <span className="text-sm">{type.label}</span>
              </label>
            ))}
          </div>
        </FilterSection>

        {/* Location */}
        {locations.length > 0 && (
          <FilterSection title="Localisation" id="location">
            <select
              value={filters.location}
              onChange={(e) => onFilterChange("location", e.target.value)}
              className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-700 focus:border-[#0055A4] focus:ring-1 focus:ring-[#0055A4] outline-none transition-all"
            >
              <option value="">Tous les lieux</option>
              {locations.map((loc) => (
                <option key={loc} value={loc}>
                  {loc}
                </option>
              ))}
            </select>
          </FilterSection>
        )}

        {/* Duration */}
        {durations.length > 0 && (
          <FilterSection title="Durée" id="duration">
            <select
              value={filters.duration}
              onChange={(e) => onFilterChange("duration", e.target.value)}
              className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-700 focus:border-[#0055A4] focus:ring-1 focus:ring-[#0055A4] outline-none transition-all"
            >
              <option value="">Toutes les durées</option>
              {durations.map((dur) => (
                <option key={dur} value={dur}>
                  {dur}
                </option>
              ))}
            </select>
          </FilterSection>
        )}

        {/* Price Range */}
        <FilterSection title="Prix" id="price">
          <div className="space-y-4">
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium text-[#0055A4]">{filters.priceMin.toLocaleString()} FC</span>
              <span className="font-medium text-[#0055A4]">{filters.priceMax.toLocaleString()} FC</span>
            </div>
            <div className="space-y-2">
              <input
                type="range"
                min={minPrice}
                max={maxPrice}
                value={filters.priceMin}
                onChange={(e) => onFilterChange("priceMin", Number(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#0055A4]"
              />
              <input
                type="range"
                min={minPrice}
                max={maxPrice}
                value={filters.priceMax}
                onChange={(e) => onFilterChange("priceMax", Number(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#0055A4]"
              />
            </div>
          </div>
        </FilterSection>

        {/* Certificate */}
        <FilterSection title="Certificat" id="certificate">
          <div className="space-y-2">
            {[
              { value: "all", label: "Indifférent" },
              { value: "true", label: "Avec certificat" },
              { value: "false", label: "Sans certificat" },
            ].map(({ value, label }) => (
              <label
                key={value}
                className={`flex items-center gap-3 px-3 py-2 rounded-lg cursor-pointer transition-colors ${
                  String(filters.certificate) === value ? "bg-[#0055A4]/5 text-[#0055A4]" : "hover:bg-slate-50"
                }`}
              >
                <input
                  type="radio"
                  name="certificate"
                  value={value}
                  checked={String(filters.certificate) === value}
                  onChange={(e) => {
                    if (e.target.value === "all") onFilterChange("certificate", "all")
                    else onFilterChange("certificate", e.target.value === "true")
                  }}
                  className="w-4 h-4 text-[#0055A4] border-slate-300 focus:ring-[#0055A4]"
                />
                <span className="text-sm">{label}</span>
              </label>
            ))}
          </div>
        </FilterSection>
      </div>
    </div>
  )
}
