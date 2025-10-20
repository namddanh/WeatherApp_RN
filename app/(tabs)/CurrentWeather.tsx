import { WeatherType } from '@/utilities/weatherType'
import { Feather } from '@expo/vector-icons'
import { StyleSheet, Text, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import RowText from '../../components/RowText'
import { useWeather } from '../context/WeatherContext'

const CurrentWeather: React.FC = () => {
  const {
    wrapper,
    container,
    tempStyles,
    feels,
    highLowWrapper,
    highLow,
    bodyWrapper,
    description,
    message
  } = styles

  const { weatherData } = useWeather() // Using context
  const currentData = weatherData?.list?.[0]
  const condition = currentData?.weather?.[0]?.main || 'Clear'
  console.log('Condition: ', condition)
  console.log('CurrentData: ', currentData)

  if (!currentData) {
    return (
      <SafeAreaView style={[styles.wrapper, { backgroundColor: '#999' }]}>
        <Text style={{ color: 'white', textAlign: 'center', marginTop: 50 }}>
          Loading weather data...
        </Text>
      </SafeAreaView>
    )
  }

  const {
    main: { temp, feels_like, temp_max, temp_min },
    weather
  } = currentData

  const weatherCondition = (weather?.[0]?.main ||
    'Clear') as keyof typeof WeatherType
  console.log('weatherCondition', weatherCondition)

  return (
    <SafeAreaView
      style={[
        wrapper,
        { backgroundColor: WeatherType[weatherCondition].backgroundColor }
      ]}
    >
      <View style={container}>
        <Feather
          name={
            WeatherType[weatherCondition].icon as keyof typeof Feather.glyphMap
          }
          size={100}
          color="black"
        ></Feather>
        <Text style={tempStyles}>{temp}</Text>
        <Text style={feels}>{`Feels like ${feels_like}`}</Text>
        <RowText
          messageOne={`High: ${temp_max} `}
          messageTwo={`Low: ${temp_min}`}
          containerStyles={highLowWrapper}
          messageOneStyles={highLow}
          messageTwoStyles={highLow}
        />
      </View>
      <RowText
        messageOne={weather[0].description}
        messageTwo={WeatherType[weatherCondition].message}
        containerStyles={bodyWrapper}
        messageOneStyles={description}
        messageTwoStyles={message}
      />
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    backgroundColor: 'pink'
  },
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center'
  },
  tempStyles: {
    color: 'black',
    fontSize: 48
  },
  feels: {
    color: 'black',
    fontSize: 30
  },
  highLow: {
    color: 'black',
    fontSize: 20
  },
  highLowWrapper: {
    flexDirection: 'row'
  },
  bodyWrapper: {
    justifyContent: 'flex-end',
    alignItems: 'flex-start',
    paddingLeft: 25,
    marginBottom: 40
  },
  description: {
    fontSize: 48
  },
  message: {
    fontSize: 30
  }
})

export default CurrentWeather
