import { Ionicons } from '@expo/vector-icons'
import { router, Tabs } from 'expo-router'
import React from 'react'

export default function _layout() {
  return (
    <Tabs 
        screenOptions={{
            tabBarActiveTintColor:'black',
            headerTitleAlign:'center',
            headerShadowVisible:false,
            
        }}
    >
        
        <Tabs.Screen 
            name='Inicio'
            options={{
                tabBarIcon:({focused,color})=>
                    <Ionicons 
                        name={focused ? 'home' : 'home-outline'}
                        size={20}
                        color={focused ? color :'black'}
                        
                    />,

            }}

        />

        <Tabs.Screen 
            name='Mascotas' 
            options={{
                headerTitle:'Mis Mascotas',

                tabBarIcon:({focused,color})=>
                    <Ionicons
                        name={focused? 'paw' : 'paw-outline'}
                        size={20}
                        color={focused ? color :'black'}
                    />,
                headerRight:()=> 
                    <Ionicons
                        name='add'
                        size={25}
                        color={'black'}
                        onPress={()=>router.push('/petRegistration')}
                        style={{paddingRight:20}}
                     />,
            }}
        />

        <Tabs.Screen    
            name='Perfil'
            options={{
                tabBarIcon:({focused,color})=>
                    <Ionicons
                        name={focused? 'person' : 'person-outline'}
                        size={20}
                        color={focused ? color :'black'}
                    />,
            }}       
            />

    </Tabs>
  )
}