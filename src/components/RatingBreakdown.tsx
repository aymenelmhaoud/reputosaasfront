import { Star } from 'lucide-react'
import type { StatsResponse } from '../types'

export default function RatingBreakdown({ stats }: { stats: StatsResponse }) {
  const max = Math.max(1, ...Object.values(stats.by_rating))

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <h3 className="text-sm font-medium text-slate-500">Répartition des notes</h3>
      <div className="mt-4 space-y-2">
        {[5, 4, 3, 2, 1].map((star) => {
          const count = stats.by_rating[String(star)] ?? 0
          const pct = Math.round((count / max) * 100)
          return (
            <div key={star} className="flex items-center gap-3">
              <span className="flex w-10 items-center gap-1 text-sm text-slate-600">
                {star} <Star size={12} className="fill-amber-400 text-amber-400" />
              </span>
              <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-100">
                <div className="h-full rounded-full bg-amber-400" style={{ width: `${pct}%` }} />
              </div>
              <span className="w-6 text-right text-sm text-slate-500">{count}</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
