import Buttons from '@/src/components/button'
import TextBox from '@/src/components/textBox'
import UpImg from '@/src/components/UpImg'
import { globalStyles } from '@/src/styles/globalStyles'
import React from 'react'
import { ScrollView, Text } from 'react-native'

export default function petRegistration() {
  return (
    
    <ScrollView style={globalStyles.container}>
      
      <Text> Nombre de la mascota </Text>
      <TextBox placeHolder='Maya'/>
      <Text> Especies </Text>
      <TextBox placeHolder='Perro'/>
      <Text> Raza </Text>
      <TextBox placeHolder='Chow Chow'/>
      <Text> Edad </Text>
      <TextBox placeHolder='12'/>
      <UpImg/>
      <Buttons label='Generar QR' onPress={()=>console.log('Qr')}/>
        
    </ScrollView>
    
  )
}

