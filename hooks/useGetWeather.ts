import * as Location from 'expo-location'
import { useEffect, useState } from 'react'

type WeatherResponse = {
  list: any[]
  city?: {
    name: string
    country: string
  }
}

export const useGetWeather = () => {
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [weather, setWeather] = useState<WeatherResponse | null>(null)
  const [lat, setLat] = useState<number | null>(null)
  const [lon, setLon] = useState<number | null>(null)

  // 1. Fetch location first
  useEffect(() => {
    ;(async () => {
      try {
        const { status } = await Location.requestForegroundPermissionsAsync()
        if (status !== 'granted') {
          setError('permission to access location was denied')
          setLoading(false)
          return
        }

        let location = await Location.getCurrentPositionAsync({})
        setLat(location.coords.latitude)
        setLon(location.coords.longitude)
      } catch (e) {
        setError('Failed to get location')
      } finally {
        setLoading(false)
      }
    })()

    return () => {}
  }, [])

  // 2. Fetch weather only after lat/lon are set
  useEffect(() => {
    const fetchWeatherData = async () => {
      if (!lat || !lon) return // Guard clause
      console.log('lat: ', lat)
      console.log('long: ', lon)

      try {
        const res = await fetch(
          `http://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${process.env.EXPO_PUBLIC_API_KEY}&units=metric`
        )

        const data = await res.json()
        console.log('Weather data:', data)
        setWeather(data)
        console.log('weather OK THIS MUST BE IT: ', weather)
      } catch (e) {
        setError('Error fetching weather data')
      } finally {
        setLoading(false)
      }
    }

    fetchWeatherData()
  }, [lat, lon])

  // 3. Log when weather updates
  // useEffect(() => {
  //   if (weather && Object.keys(weather).length > 0) {
  //     console.log('✅ Weather updated:', weather)
  //   }
  // }, [weather])

  return [loading, error, weather]
}
