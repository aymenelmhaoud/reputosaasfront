import { useCallback, useState } from 'react'

const STORAGE_KEY = 'reputo_place_id'

/**
 * The backend ties reviews/stats to a Google Place ID but has no endpoint yet
 * to store one per account, so it's kept client-side until that lands.
 */
export function usePlaceId() {
  const [placeId, setPlaceIdState] = useState<string>(() => localStorage.getItem(STORAGE_KEY) ?? '')

  const setPlaceId = useCallback((value: string) => {
    localStorage.setItem(STORAGE_KEY, value)
    setPlaceIdState(value)
  }, [])

  const clearPlaceId = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY)
    setPlaceIdState('')
  }, [])

  return { placeId, setPlaceId, clearPlaceId }
}
