import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import { yandexMapsApiKey } from '@/config/yandex'

interface YandexGeoObject {
  GeoObject: {
    Point: {
      pos: string
    }
  }
}

interface YandexGeocodeResponse {
  response: {
    GeoObjectCollection: {
      featureMember: YandexGeoObject[]
    }
  }
}

export const geocoderApi = createApi({
  reducerPath: 'geocoderApi',
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://geocode-maps.yandex.ru/1.x/',
  }),
  endpoints: (builder) => ({
    geocode: builder.query<[number, number] | null, string>({
      query: (address) => ({
        url: '',
        params: {
          apikey: yandexMapsApiKey,
          geocode: address,
          format: 'json',
          results: 1,
        },
      }),
      transformResponse: (response: YandexGeocodeResponse) => {
        try {
          const members = response.response.GeoObjectCollection.featureMember

          if (members.length === 0) {
return null
}

          const pos = members[0].GeoObject.Point.pos
          const [lng, lat] = pos.split(' ').map(Number)

          return [lat, lng] as [number, number]
        } catch {
          return null
        }
      },
    }),
  }),
})

export const { useLazyGeocodeQuery, useGeocodeQuery } = geocoderApi
