"use client"

import type React from "react"

import { useState } from "react"
import { Star, User, ThumbsUp, MessageSquare } from "lucide-react"
import toast from "react-hot-toast"

interface Review {
  id: number
  author: string
  rating: number
  comment: string
  date: string
  avatar?: string
  helpful?: number
}

interface ReviewsSectionProps {
  formationId: number
}

const MOCK_REVIEWS: Review[] = [
  {
    id: 1,
    author: "Pierre Mukala",
    rating: 5,
    comment:
      "Excellente formation ! Le contenu est très bien structuré et l'instructeur explique très clairement. Je recommande vivement!",
    date: "2025-11-20",
    avatar: "https://i.pravatar.cc/150?img=1",
    helpful: 24,
  },
  {
    id: 2,
    author: "Sophie Tshimanga",
    rating: 4,
    comment:
      "Très bonne formation, mais j'aurais aimé plus de projets pratiques. Le prix est juste pour la qualité offerte.",
    date: "2025-11-15",
    avatar: "https://i.pravatar.cc/150?img=2",
    helpful: 18,
  },
  {
    id: 3,
    author: "Marc Kinshasa",
    rating: 5,
    comment: "Formation complète avec un excellent suivi. Les ressources pédagogiques sont très utiles.",
    date: "2025-11-10",
    avatar: "https://i.pravatar.cc/150?img=3",
    helpful: 12,
  },
]

export function ReviewsSection({ formationId }: ReviewsSectionProps) {
  const [reviews, setReviews] = useState<Review[]>(MOCK_REVIEWS)
  const [showForm, setShowForm] = useState(false)
  const [rating, setRating] = useState(5)
  const [comment, setComment] = useState("")
  const [author, setAuthor] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [hoveredStar, setHoveredStar] = useState(0)

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!author.trim() || !comment.trim()) {
      toast.error("Veuillez remplir tous les champs")
      return
    }

    setIsSubmitting(true)

    try {
      await new Promise((resolve) => setTimeout(resolve, 1000))

      const newReview: Review = {
        id: reviews.length + 1,
        author: author.trim(),
        rating,
        comment: comment.trim(),
        date: new Date().toISOString().split("T")[0],
        avatar: `https://i.pravatar.cc/150?img=${Math.floor(Math.random() * 70)}`,
        helpful: 0,
      }

      setReviews([newReview, ...reviews])
      setAuthor("")
      setComment("")
      setRating(5)
      setShowForm(false)
      toast.success("Avis publié avec succès!")
    } catch (error) {
      toast.error("Erreur lors de la publication de l'avis")
    } finally {
      setIsSubmitting(false)
    }
  }

  const averageRating = (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)

  return (
    <div className="space-y-8 animate-fadeIn">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Average Rating Card */}
        <div className="bg-gradient-to-br from-[#0055A4] to-[#004080] rounded-2xl p-6 text-white">
          <p className="text-white/70 text-sm font-medium mb-2">Note moyenne</p>
          <div className="flex items-baseline gap-2 mb-3">
            <span className="text-5xl font-black">{averageRating}</span>
            <span className="text-2xl text-white/50">/5</span>
          </div>
          <div className="flex gap-1 mb-3">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-5 h-5 ${
                  i < Math.floor(Number.parseFloat(averageRating)) ? "fill-[#F58220] text-[#F58220]" : "text-white/30"
                }`}
              />
            ))}
          </div>
          <p className="text-white/70 text-sm">{reviews.length} avis vérifiés</p>
        </div>

        {/* Rating Distribution */}
        <div className="md:col-span-2 bg-slate-50 rounded-2xl p-6">
          <p className="font-semibold text-slate-900 mb-4">Distribution des notes</p>
          <div className="space-y-3">
            {[5, 4, 3, 2, 1].map((stars) => {
              const count = reviews.filter((r) => r.rating === stars).length
              const percentage = (count / reviews.length) * 100
              return (
                <div key={stars} className="flex items-center gap-3">
                  <div className="flex items-center gap-1 w-20">
                    <span className="text-sm font-semibold text-slate-700">{stars}</span>
                    <Star className="w-4 h-4 fill-[#F58220] text-[#F58220]" />
                  </div>
                  <div className="flex-1 h-3 bg-slate-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-[#F58220] to-[#ff9a40] rounded-full transition-all duration-500"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                  <span className="text-sm font-semibold text-slate-500 w-8 text-right">{count}</span>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {!showForm && (
        <button
          onClick={() => setShowForm(true)}
          className="w-full py-4 px-6 bg-gradient-to-r from-[#0055A4] to-[#0066cc] text-white font-bold rounded-xl shadow-lg shadow-[#0055A4]/20 hover:shadow-xl hover:-translate-y-0.5 transition-all flex items-center justify-center gap-3"
        >
          <MessageSquare className="w-5 h-5" />
          Partager votre avis
        </button>
      )}

      {showForm && (
        <form
          onSubmit={handleSubmitReview}
          className="bg-gradient-to-br from-slate-50 to-white rounded-2xl p-8 border border-slate-200 shadow-lg"
        >
          <h3 className="text-2xl font-bold text-slate-900 mb-6">Partager votre expérience</h3>

          {/* Rating Input */}
          <div className="mb-8">
            <label className="block text-sm font-bold text-slate-700 mb-4">Votre note</label>
            <div className="flex gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  onMouseEnter={() => setHoveredStar(star)}
                  onMouseLeave={() => setHoveredStar(0)}
                  className="transition-transform hover:scale-110"
                >
                  <Star
                    className={`w-10 h-10 transition-colors ${
                      star <= (hoveredStar || rating) ? "fill-[#F58220] text-[#F58220]" : "text-slate-200"
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Author Input */}
          <div className="mb-6">
            <label htmlFor="author" className="block text-sm font-bold text-slate-700 mb-2">
              Votre nom
            </label>
            <input
              id="author"
              type="text"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              placeholder="Entrez votre nom"
              className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0055A4] focus:border-transparent transition-all"
              required
            />
          </div>

          {/* Comment Input */}
          <div className="mb-8">
            <label htmlFor="comment" className="block text-sm font-bold text-slate-700 mb-2">
              Votre avis
            </label>
            <textarea
              id="comment"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Partagez votre expérience avec cette formation..."
              rows={4}
              className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0055A4] focus:border-transparent resize-none transition-all"
              required
            />
          </div>

          {/* Form Actions */}
          <div className="flex gap-4">
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 py-4 px-6 bg-gradient-to-r from-[#0055A4] to-[#0066cc] text-white font-bold rounded-xl shadow-lg shadow-[#0055A4]/20 hover:shadow-xl hover:-translate-y-0.5 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? "Publication..." : "Publier mon avis"}
            </button>
            <button
              type="button"
              onClick={() => {
                setShowForm(false)
                setAuthor("")
                setComment("")
                setRating(5)
              }}
              className="flex-1 py-4 px-6 bg-slate-100 text-slate-700 font-bold rounded-xl hover:bg-slate-200 transition-all"
            >
              Annuler
            </button>
          </div>
        </form>
      )}

      <div className="space-y-6">
        <h3 className="text-2xl font-bold text-slate-900">Avis des participants</h3>
        {reviews.length === 0 ? (
          <div className="text-center py-16 bg-slate-50 rounded-2xl">
            <MessageSquare className="w-12 h-12 text-slate-300 mx-auto mb-4" />
            <p className="text-slate-600 font-medium">Aucun avis pour le moment.</p>
            <p className="text-slate-500 text-sm">Soyez le premier à partager votre expérience!</p>
          </div>
        ) : (
          reviews.map((review) => (
            <div
              key={review.id}
              className="bg-white border border-slate-200 rounded-2xl p-6 hover:shadow-lg hover:border-[#0055A4]/20 transition-all"
            >
              <div className="flex items-start gap-4">
                {/* Avatar */}
                {review.avatar ? (
                  <img
                    src={review.avatar || "/placeholder.svg"}
                    alt={review.author}
                    className="w-14 h-14 rounded-xl object-cover shadow-md"
                  />
                ) : (
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center shadow-inner">
                    <User className="w-7 h-7 text-slate-400" />
                  </div>
                )}

                <div className="flex-1">
                  {/* Author and Date */}
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-bold text-slate-900">{review.author}</h4>
                    <span className="text-sm text-slate-400">{review.date}</span>
                  </div>

                  {/* Rating */}
                  <div className="flex items-center gap-2 mb-4">
                    <div className="flex gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < review.rating ? "fill-[#F58220] text-[#F58220]" : "text-slate-200"
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-sm font-semibold text-slate-700">{review.rating}/5</span>
                  </div>

                  {/* Comment */}
                  <p className="text-slate-600 leading-relaxed mb-4">{review.comment}</p>

                  {/* Helpful */}
                  <button className="flex items-center gap-2 text-slate-400 hover:text-[#0055A4] transition-colors group">
                    <ThumbsUp className="w-4 h-4 group-hover:scale-110 transition-transform" />
                    <span className="text-sm font-medium">Utile ({review.helpful || 0})</span>
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
