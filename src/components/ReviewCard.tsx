import { useState } from 'react'
import { Send } from 'lucide-react'
import RatingStars from './RatingStars'
import Spinner from './Spinner'
import type { ReviewResponse } from '../types'

interface ReviewCardProps {
  review: ReviewResponse
  onReply: (reviewId: number, reply: string) => Promise<void>
}

export default function ReviewCard({ review, onReply }: ReviewCardProps) {
  const [replyText, setReplyText] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const hasReply = Boolean(review.reply)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!replyText.trim()) return
    setIsSubmitting(true)
    setError(null)
    try {
      await onReply(review.id, replyText.trim())
      setReplyText('')
    } catch {
      setError("Impossible d'envoyer la réponse. Réessayez.")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="font-semibold text-slate-900">{review.author_name}</p>
          <div className="mt-1 flex items-center gap-2">
            <RatingStars rating={review.rating} />
            <span className="text-xs text-slate-400">
              {new Date(review.published_at).toLocaleDateString('fr-FR')}
            </span>
          </div>
        </div>
      </div>

      {review.text && <p className="mt-3 text-sm leading-relaxed text-slate-700">{review.text}</p>}

      {hasReply ? (
        <div className="mt-4 rounded-lg bg-slate-50 p-3">
          <p className="text-xs font-medium text-slate-500">Votre réponse</p>
          <p className="mt-1 text-sm text-slate-700">{review.reply}</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-4 flex items-start gap-2">
          <textarea
            value={replyText}
            onChange={(e) => setReplyText(e.target.value)}
            placeholder="Répondre à cet avis..."
            rows={2}
            className="flex-1 resize-none rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100"
          />
          <button
            type="submit"
            disabled={isSubmitting || !replyText.trim()}
            className="flex h-9 items-center gap-1.5 rounded-lg bg-brand-600 px-3 text-sm font-medium text-white transition hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isSubmitting ? <Spinner className="h-4 w-4 border-white/40 border-t-white" /> : <Send size={14} />}
            Envoyer
          </button>
        </form>
      )}
      {error && <p className="mt-2 text-xs text-red-500">{error}</p>}
    </div>
  )
}
