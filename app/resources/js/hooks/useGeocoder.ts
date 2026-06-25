import { useCallback } from 'react'
import { useLazyGeocodeQuery } from '@/services/geocoderApi'

const coordinateCache = new Map<string, [number, number]>()

interface UseGeocoderResult {
  getCoordinates: (address: string) => Promise<[number, number] | null>
  isLoading: boolean
  error: string | null
  clearError: () => void
}

export function useGeocoder(): UseGeocoderResult {
  const [trigger, { isLoading, error: apiError }] = useLazyGeocodeQuery()

  const getCoordinates = useCallback(
    async (address: string): Promise<[number, number] | null> => {
      if (!address.trim()) {
        return null
      }

      const cached = coordinateCache.get(address)

      if (cached) {
        console.log('[RTK] using cached coordinates for:', address)

        return cached
      }

      console.log('[RTK] geocoding address:', address)

      const result = await trigger(address)

      console.log('[RTK] lazy query result:', result)

      if (result.error) {
        console.error('[RTK] geocoding failed:', result.error)

        return null
      }

      const data = result.data

      if (!data || data.error || !data.coordinates) {
        console.warn('[RTK] no coordinates for address:', address, data)

        return null
      }

      coordinateCache.set(address, data.coordinates)

      return data.coordinates
    },
    [trigger],
  )

  const error =
    apiError && 'error' in apiError
      ? String(apiError.error)
      : apiError && 'data' in apiError && (apiError.data as { error?: string })?.error
        ? (apiError.data as { error: string }).error
        : null

  const clearError = useCallback(() => {}, [])

  return { getCoordinates, isLoading, error, clearError }
}
