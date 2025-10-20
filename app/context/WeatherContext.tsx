import React, { createContext, useContext, useState } from 'react'

type WeatherContextType = {
  weatherData: any
  setWeather: (data: any) => void
}

const WeatherContext = createContext<WeatherContextType | undefined>(undefined)

export const WeatherProvider = ({
  children
}: {
  children: React.ReactNode
}) => {
  const [weatherData, setWeather] = useState(null)

  return (
    <WeatherContext.Provider value={{ weatherData, setWeather }}>
      {children}
    </WeatherContext.Provider>
  )
}

export const useWeather = () => {
  const context = useContext(WeatherContext)
  if (!context)
    throw new Error('useWeather must be used within a WeatherProvider')
  return context
}
