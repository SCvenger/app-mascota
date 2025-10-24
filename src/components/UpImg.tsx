import { Ionicons } from '@expo/vector-icons'
import * as Haptics from 'expo-haptics'
import React from 'react'
import { Pressable, StyleSheet, Text, View } from 'react-native'

export default function UpImg() {
  return (
    <View style={style.container}>
      
        <Ionicons style={style.iconP} name='paw-sharp' color={'#00d56b'} size={30}/>
        <Text style={style.title}>Subir foto</Text>
        <Text style={style.subtitle}>Elige la foto mas bonita</Text>
    
        <Pressable style={({pressed})=>[style.button,style.icon,{opacity:pressed? .8 : 1}]} onPress={()=>{Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy)}}>
          <Ionicons style={style.icon} name='image' size={20} />
          <Text>Subir</Text>
        </Pressable>
    </View>
  )
}

const style= StyleSheet.create({
    container:{
        borderWidth:2,
        borderStyle: 'dashed',
        width:'100%',
        height:350,
        borderRadius:22,
        marginTop:10, 
        marginBottom:10,
        alignItems:'center',
        paddingTop:80,
        gap:10,
        backgroundColor:'white'
    },
    button:{
      backgroundColor: '#00d56b',
      paddingVertical:10,
      marginTop:10,
      borderRadius:18,    
      flexDirection:'row',
      alignItems:'center',
      paddingRight:15
    },
    icon:{
      paddingHorizontal:10

    },
    title:{
      fontWeight:'bold',
      fontSize:20
    },
    subtitle:{
      color:'gray'
    },
    iconP:{
      padding:10,
      borderRadius:22,
      backgroundColor:'#a0f6b7ff',
      
    }

})