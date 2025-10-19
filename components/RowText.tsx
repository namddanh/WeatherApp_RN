import React from 'react'
import { Text, TextStyle, View, ViewStyle } from 'react-native'

type RowTextProps = {
  messageOne: string
  messageTwo: string
  containerStyles?: ViewStyle
  messageOneStyles?: TextStyle
  messageTwoStyles?: TextStyle
}

const RowText: React.FC<RowTextProps> = (props) => {
  const {
    messageOne,
    messageTwo,
    containerStyles,
    messageOneStyles,
    messageTwoStyles
  } = props

  return (
    <View style={containerStyles}>
      <Text style={messageOneStyles}>{messageOne}</Text>
      <Text style={messageTwoStyles}>{messageTwo}</Text>
    </View>
  )
}

export default RowText
