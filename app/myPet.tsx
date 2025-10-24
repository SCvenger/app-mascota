import { globalStyles } from '@/src/styles/globalStyles'
import React from 'react'
import { ScrollView, StyleSheet, Text } from 'react-native'

export default function myPet() {
  return (
    <ScrollView style={globalStyles.container}>
        <Text>hola</Text>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
    container:{

    }
})