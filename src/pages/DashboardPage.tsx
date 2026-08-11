import { useEffect, useState, type FormEvent } from 'react'
import { MessageSquare, Star, TrendingUp, MapPin } from 'lucide-react'
import { usePlaceId } from '../hooks/usePlaceId'
import { getReviews, getStats, replyToReview } from '../api/dashboard'
import { extractErrorMessage } from '../lib/api'
import StatCard from '../components/StatCard'
import RatingBreakdown from '../components/RatingBreakdown'
import ReviewCard from '../components/ReviewCard'
import Spinner from '../components/Spinner'
import type { ReviewResponse, StatsResponse } from '../types'

const PAGE_SIZE = 10

export default function DashboardPage() {
  const { placeId, setPlaceId } = usePlaceId()
  const [placeIdInput, setPlaceIdInput] = useState(placeId)

  const [reviews, setReviews] = useState<ReviewResponse[]>([])
  const [stats, setStats] = useState<StatsResponse | null>(null)
  const [ratingFilter, setRatingFilter] = useState<number | ''>('')
  const [offset, setOffset] = useState(0)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!placeId) return
    setIsLoading(true)
    setError(null)

    Promise.all([
      getReviews({
        place_id: placeId,
        rating: ratingFilter || undefined,
        limit: PAGE_SIZE,
        offset,
      }),
      getStats(placeId),
    ])
      .then(([reviewsData, statsData]) => {
        setReviews(reviewsData)
        setStats(statsData)
      })
      .catch((err) => setError(extractErrorMessage(err, 'Impossible de charger les avis.')))
      .finally(() => setIsLoading(false))
  }, [placeId, ratingFilter, offset])

  function handleConnectPlace(e: FormEvent) {
    e.preventDefault()
    if (!placeIdInput.trim()) return
    setOffset(0)
    setPlaceId(placeIdInput.trim())
  }

  async function handleReply(reviewId: number, reply: string) {
    await replyToReview(reviewId, reply)
    setReviews((prev) =>
      prev.map((r) => (r.id === reviewId ? { ...r, reply, replied_at: new Date().toISOString() } : r)),
    )
  }

  if (!placeId) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center">
        <div className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-2 text-brand-600">
            <MapPin size={20} />
            <h2 className="text-lg font-semibold text-slate-900">Connectez votre fiche Google</h2>
          </div>
          <p className="mt-2 text-sm text-slate-500">
            Renseignez l'identifiant (Place ID) de votre établissement pour afficher vos avis Google.
          </p>
          <form onSubmit={handleConnectPlace} className="mt-4 flex gap-2">
            <input
              type="text"
              value={placeIdInput}
              onChange={(e) => setPlaceIdInput(e.target.value)}
              placeholder="ChIJ..."
              className="flex-1 rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100"
            />
            <button
              type="submit"
              className="rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700"
            >
              Connecter
            </button>
          </form>
        </div>
      </div>
    )
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Tableau de bord</h1>
          <p className="mt-1 flex items-center gap-1 text-sm text-slate-500">
            <MapPin size={14} /> {placeId}
          </p>
        </div>
        <button
          onClick={() => {
            setPlaceIdInput('')
            setPlaceId('')
          }}
          className="text-sm text-slate-500 underline-offset-2 hover:text-brand-600 hover:underline"
        >
          Changer de fiche
        </button>
      </div>

      {error && <p className="mt-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">{error}</p>}

      {stats && (
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <StatCard label="Total des avis" value={stats.total} icon={MessageSquare} />
          <StatCard label="Note moyenne" value={stats.average_rating.toFixed(1)} icon={Star} />
          <StatCard
            label="Avis 5 étoiles"
            value={stats.by_rating['5'] ?? 0}
            icon={TrendingUp}
            hint={stats.total ? `${Math.round(((stats.by_rating['5'] ?? 0) / stats.total) * 100)}% du total` : undefined}
          />
        </div>
      )}

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-slate-900">Avis récents</h2>
            <select
              value={ratingFilter}
              onChange={(e) => {
                setOffset(0)
                setRatingFilter(e.target.value ? Number(e.target.value) : '')
              }}
              className="rounded-lg border border-slate-200 px-3 py-1.5 text-sm outline-none focus:border-brand-400"
            >
              <option value="">Toutes les notes</option>
              {[5, 4, 3, 2, 1].map((n) => (
                <option key={n} value={n}>
                  {n} étoiles
                </option>
              ))}
            </select>
          </div>

          <div className="mt-4 space-y-4">
            {isLoading && (
              <div className="flex justify-center py-10">
                <Spinner />
              </div>
            )}

            {!isLoading && reviews.length === 0 && (
              <p className="rounded-xl border border-dashed border-slate-200 bg-white py-10 text-center text-sm text-slate-400">
                Aucun avis pour le moment.
              </p>
            )}

            {!isLoading && reviews.map((review) => <ReviewCard key={review.id} review={review} onReply={handleReply} />)}
          </div>

          {!isLoading && reviews.length > 0 && (
            <div className="mt-4 flex justify-center gap-2">
              <button
                disabled={offset === 0}
                onClick={() => setOffset((o) => Math.max(0, o - PAGE_SIZE))}
                className="rounded-lg border border-slate-200 px-3 py-1.5 text-sm text-slate-600 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Précédent
              </button>
              <button
                disabled={reviews.length < PAGE_SIZE}
                onClick={() => setOffset((o) => o + PAGE_SIZE)}
                className="rounded-lg border border-slate-200 px-3 py-1.5 text-sm text-slate-600 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Suivant
              </button>
            </div>
          )}
        </div>

        <div>{stats && <RatingBreakdown stats={stats} />}</div>
      </div>
    </div>
  )
}
