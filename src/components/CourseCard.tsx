"use client"

import { useNavigate } from "react-router-dom"
import { MapPin, Clock, Award, Star, Building2 } from "lucide-react"
import { useState } from "react"

interface Course {
  id: number
  image: string
  title: string
  description?: string
  provider: string
  entrepriseName?: string
  entrepriseLogo?: string
  location: string
  type: string
  level: string
  category?: string
  certificate: boolean
  price?: number
  duree?: string
  rating?: number
  reviewsCount?: number
  studentsCount?: number
  isNew?: boolean
  isBestseller?: boolean
}

interface CourseCardProps {
  course: Course
}

export function CourseCard({ course }: CourseCardProps) {
  const navigate = useNavigate()
  const [imageLoaded, setImageLoaded] = useState(false)

  const handleViewMore = () => {
    navigate(`/formation/${course.id}`)
  }

  const formatPrice = (price?: number) => {
    if (!price) return "Gratuit"
    return `${price.toLocaleString("fr-FR")} XAF`
  }

  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-sm transition-all duration-300 hover:shadow-xl hover:border-[#0055A4] cursor-pointer">
      {/* Image Container */}
      <div className="relative h-52 w-full bg-slate-100 overflow-hidden">
        {!imageLoaded && (
          <div className="absolute inset-0 bg-gradient-to-r from-slate-100 via-slate-200 to-slate-100 animate-pulse" />
        )}

        {course.image && course.image !== "https://via.placeholder.com/400x300" ? (
          <img
            className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 ${imageLoaded ? "opacity-100" : "opacity-0"}`}
            src={course.image || "/placeholder.svg"}
            alt={course.title}
            onLoad={() => setImageLoaded(true)}
          />
        ) : (
          <div className="h-full w-full flex items-center justify-center bg-slate-100">
            <Building2 className="w-16 h-16 text-slate-300" />
          </div>
        )}

        {course.certificate && (
          <div className="absolute top-4 right-4">
            <span className="px-4 py-2 bg-emerald-500 text-white text-sm font-semibold rounded-full flex items-center gap-2 shadow-lg">
              <Award className="w-4 h-4" />
              Certifiée
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-5">
        {course.category && (
          <span className="text-xs font-bold text-[#F58220] uppercase tracking-wide mb-2">{course.category}</span>
        )}

        <h3 className="text-lg font-bold text-slate-900 mb-2 line-clamp-2 group-hover:text-[#0055A4] transition-colors duration-300">
          {course.title}
        </h3>

        <p className="text-sm text-slate-500 mb-4">{course.entrepriseName || course.provider}</p>

        <div className="flex items-center gap-4 mb-4 text-sm text-slate-500">
          {course.location && (
            <div className="flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-slate-400" />
              <span>{course.location}</span>
            </div>
          )}
          {course.duree && (
            <div className="flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-slate-400" />
              <span>{course.duree}</span>
            </div>
          )}
        </div>

        {course.rating && (
          <div className="flex items-center gap-2 mb-4">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-4 h-4 ${
                    i < Math.floor(course.rating || 0)
                      ? "fill-[#F58220] text-[#F58220]"
                      : i < (course.rating || 0)
                        ? "fill-[#F58220]/50 text-[#F58220]/50"
                        : "fill-slate-200 text-slate-200"
                  }`}
                />
              ))}
            </div>
            <span className="text-sm font-semibold text-slate-700">{course.rating.toFixed(1)}</span>
          </div>
        )}

        <div className="mt-auto pt-4 flex items-end justify-between">
          <div className="flex flex-col">
            <span className="text-xs text-slate-400 mb-1">Prix:</span>
            <span className="text-xl font-bold text-[#0055A4]">{formatPrice(course.price)}</span>
          </div>

          <button
            onClick={handleViewMore}
            className="px-6 py-2.5 bg-[#0055A4] hover:bg-[#004080] text-white text-sm font-semibold rounded-lg transition-colors duration-300"
          >
            Voir
          </button>
        </div>
      </div>
    </div>
  )
}
