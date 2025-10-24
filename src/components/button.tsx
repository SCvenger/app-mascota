import * as Haptics from 'expo-haptics'
import React from 'react'
import { DimensionValue, Pressable, StyleSheet, Text } from 'react-native'

type Props={
  onPress:()=>void
  label: string
  size?:DimensionValue
  tall?:DimensionValue

}

export default function Buttons({onPress,label,size='100%',tall=60}: Props) {

  return (
  <Pressable style={({pressed})=>[style.container, { width: size ,height:tall, opacity: pressed? .8 :1 }]} 
  onPress={()=>{
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy); 
    onPress()}} >
  <Text style={style.text}>{label}</Text>
  </Pressable>

  )

}

const style= StyleSheet.create({
    container:{
      width:'100%',
      height:60,
      alignItems:'center',
      justifyContent:'center',
      padding:3,
      marginBottom:10,
      marginTop:10,
      backgroundColor:'#00d56b',
      borderRadius:30,
    },

    text:{
      color:'#111111',
      fontSize:16
    }
})