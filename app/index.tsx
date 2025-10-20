import { useGetWeather } from '@/hooks/useGetWeather'
import { Redirect } from 'expo-router'
import React, { useEffect } from 'react'
import { ActivityIndicator, StyleSheet, View } from 'react-native'
import { useWeather } from './context/WeatherContext'

// api.openweathermap.org/data/2.5/forecast?lat={lat}&lon={lon}&appid={API key}

const Index = () => {
  const [loading, error, weather] = useGetWeather()
  const { setWeather } = useWeather()
  console.log(loading, error, weather)
  console.log('weather wow:', weather)

  useEffect(() => {
    if (weather) setWeather(weather)
  }, [weather])

  if (weather) {
    return <Redirect href="/(tabs)/CurrentWeather" />
  }

  return (
    <View style={styles.container}>
      <ActivityIndicator size={'large'} color={'cyan'} />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#787878',
    justifyContent: 'center',
    flex: 1
  }
})

export default Index
