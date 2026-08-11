import { useEffect, useState } from 'react'
import { CreditCard } from 'lucide-react'
import { getSubscription } from '../api/dashboard'
import { extractErrorMessage } from '../lib/api'
import Spinner from '../components/Spinner'
import type { PlanType, SubscriptionResponse, SubscriptionStatus } from '../types'

const PLAN_LABELS: Record<PlanType, string> = {
  free: 'Gratuit',
  starter: 'Starter',
  pro: 'Pro',
  enterprise: 'Enterprise',
}

const STATUS_STYLES: Record<SubscriptionStatus, string> = {
  active: 'bg-emerald-50 text-emerald-700',
  trialing: 'bg-blue-50 text-blue-700',
  past_due: 'bg-amber-50 text-amber-700',
  canceled: 'bg-red-50 text-red-700',
  incomplete: 'bg-slate-100 text-slate-600',
}

const STATUS_LABELS: Record<SubscriptionStatus, string> = {
  active: 'Actif',
  trialing: "Période d'essai",
  past_due: 'Paiement en retard',
  canceled: 'Annulé',
  incomplete: 'Incomplet',
}

export default function SubscriptionPage() {
  const [subscription, setSubscription] = useState<SubscriptionResponse | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    getSubscription()
      .then(setSubscription)
      .catch((err) => setError(extractErrorMessage(err, "Impossible de charger l'abonnement.")))
      .finally(() => setIsLoading(false))
  }, [])

  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-900">Abonnement</h1>
      <p className="mt-1 text-sm text-slate-500">Gérez votre formule ReputoSAAS.</p>

      {isLoading && (
        <div className="mt-10 flex justify-center">
          <Spinner />
        </div>
      )}

      {error && <p className="mt-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">{error}</p>}

      {subscription && (
        <div className="mt-6 max-w-lg rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-50 text-brand-600">
                <CreditCard size={18} />
              </span>
              <div>
                <p className="text-lg font-semibold text-slate-900">{PLAN_LABELS[subscription.plan]}</p>
                <p className="text-xs text-slate-400">Formule actuelle</p>
              </div>
            </div>
            <span className={`rounded-full px-3 py-1 text-xs font-medium ${STATUS_STYLES[subscription.status]}`}>
              {STATUS_LABELS[subscription.status]}
            </span>
          </div>

          <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-slate-100 pt-4 text-sm">
            <div>
              <dt className="text-slate-400">Début de période</dt>
              <dd className="mt-1 font-medium text-slate-800">
                {new Date(subscription.current_period_start).toLocaleDateString('fr-FR')}
              </dd>
            </div>
            <div>
              <dt className="text-slate-400">Fin de période</dt>
              <dd className="mt-1 font-medium text-slate-800">
                {new Date(subscription.current_period_end).toLocaleDateString('fr-FR')}
              </dd>
            </div>
          </dl>

          <p className="mt-6 text-xs text-slate-400">
            La gestion des paiements (changement de formule, résiliation) est assurée par Stripe et sera bientôt
            disponible ici.
          </p>
        </div>
      )}
    </div>
  )
}
