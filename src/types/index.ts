export interface UserResponse {
  id: number
  email: string
  full_name: string
  is_active: boolean
  is_verified: boolean
  created_at?: string
}

export interface ReviewResponse {
  id: number
  google_review_id: string
  author_name: string
  rating: 1 | 2 | 3 | 4 | 5
  text?: string | null
  published_at: string
  place_id: string
  user_id: number
  reply?: string | null
  replied_at?: string | null
  created_at: string
}

export interface StatsResponse {
  total: number
  average_rating: number
  by_rating: Record<string, number>
}

export type PlanType = 'free' | 'starter' | 'pro' | 'enterprise'
export type SubscriptionStatus = 'active' | 'canceled' | 'past_due' | 'trialing' | 'incomplete'

export interface SubscriptionResponse {
  id: number
  user_id: number
  plan: PlanType
  status: SubscriptionStatus
  stripe_subscription_id: string
  current_period_start: string
  current_period_end: string
  canceled_at?: string | null
  created_at: string
}
