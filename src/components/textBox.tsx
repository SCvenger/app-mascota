import React from 'react'
import { TextInput } from 'react-native'
import { Colors, globalStyles } from '../styles/globalStyles'

type Props={
    placeHolder:string

}

export default function TextBox({placeHolder}:Props) {
  return (
    <TextInput style={globalStyles.textBoxContainer}
        placeholder={placeHolder}
        placeholderTextColor={Colors.textSecondary}
        
    />
  )
}