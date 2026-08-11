import { api } from '../lib/api'
import type { ReviewResponse, StatsResponse, SubscriptionResponse } from '../types'

export interface ReviewsQuery {
  place_id: string
  rating?: number
  limit?: number
  offset?: number
}

export async function getReviews(query: ReviewsQuery): Promise<ReviewResponse[]> {
  const { data } = await api.get<ReviewResponse[]>('/dashboard/reviews', { params: query })
  return data
}

export async function replyToReview(reviewId: number, reply: string): Promise<unknown> {
  const { data } = await api.post(`/dashboard/reviews/${reviewId}/reply`, { reply })
  return data
}

export async function getStats(placeId: string): Promise<StatsResponse> {
  const { data } = await api.get<StatsResponse>('/dashboard/stats', { params: { place_id: placeId } })
  return data
}

export async function getSubscription(): Promise<SubscriptionResponse> {
  const { data } = await api.get<SubscriptionResponse>('/dashboard/subscription')
  return data
}
