import { Feather } from '@expo/vector-icons'
import React from 'react'
import { StyleSheet, Text, TextStyle, View } from 'react-native'

type IconTextProps = {
  iconName: keyof typeof Feather.glyphMap
  iconColor: string
  bodyText: string
  bodyTextStyles?: TextStyle
}

const IconText: React.FC<IconTextProps> = (props) => {
  const { iconName, iconColor, bodyText, bodyTextStyles } = props
  const { container, textTheme } = styles

  return (
    <View style={container}>
      <Feather name={iconName} size={50} color={iconColor} />
      <Text style={[bodyTextStyles, textTheme]}>{bodyText}</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center'
  },
  textTheme: {
    fontWeight: 'bold'
  }
})

export default IconText
