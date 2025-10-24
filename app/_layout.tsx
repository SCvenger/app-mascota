import { Stack } from 'expo-router'
import React from 'react'

const _layout = () => {
  return (
    <>
    
    <Stack
      screenOptions={{
        headerTitleAlign:'center',
        headerShadowVisible:false,
        
      }}
    >
      <Stack.Screen
        name='(tabs)'
        options={{
          headerShown:false
          
        }}
      />

      <Stack.Screen
        name='petRegistration'
        options={{
          title:'Registro de Mascotas',
          headerTitleStyle:{},
          navigationBarHidden: true,
        }}
      />

      <Stack.Screen
        name='myPet'
        options={{
          title:'Mi Mascota',
          navigationBarHidden:true
        }}
      />

    </Stack>

    </>
  )
}

export default _layout