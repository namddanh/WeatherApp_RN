import { Feather } from '@expo/vector-icons'
import React from 'react'
import {
  FlatList,
  ImageBackground,
  StatusBar,
  StyleSheet,
  Text
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import ListItem from '../../components/ListItem'

type WeatherItem = {
  dt_txt: string
  main: {
    temp_max: number
    temp_min: number
  }
  weather: {
    main: string
  }[]
}

const DATA = [
  {
    dt_txt: '2023-02-18 12:00:00',
    main: {
      temp_max: 8.55,
      temp_min: 7.55
    },
    weather: [
      {
        main: 'Clear'
      }
    ]
  },
  {
    dt_txt: '2023-02-18 15:00:00',
    main: {
      temp_max: 8.55,
      temp_min: 7.55
    },
    weather: [
      {
        main: 'Clouds'
      }
    ]
  },
  {
    dt_txt: '2023-02-18 18:00:00',
    main: {
      temp_max: 8.55,
      temp_min: 7.55
    },
    weather: [
      {
        main: 'Rain'
      }
    ]
  }
]

const UpcomingWeather: React.FC = () => {
  const iconMap: Record<string, keyof typeof Feather.glyphMap> = {
    Clear: 'sun',
    Clouds: 'cloud',
    Rain: 'cloud-rain'
  }

  const renderItem = ({ item }: { item: WeatherItem }) => (
    <ListItem
      condition={iconMap[item.weather[0].main] || 'help-circle'}
      dt_txt={item.dt_txt}
      min={item.main.temp_min}
      max={item.main.temp_max}
    />
  )

  const { container, image } = styles

  return (
    <SafeAreaView style={container}>
      <ImageBackground
        style={image}
        source={require('../../assets/images/upcoming-background.jpg')}
      >
        <Text>Upcoming Weather</Text>
        <FlatList<WeatherItem>
          data={DATA}
          renderItem={renderItem}
          keyExtractor={(item) => item.dt_txt}
        />
      </ImageBackground>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: StatusBar.currentHeight || 0,
    backgroundColor: 'royalblue'
  },
  image: {
    flex: 1
  }
})

export default UpcomingWeather
