import {Stack, Tabs } from "expo-router";
import {Ionicons} from "@expo/vector-icons" 
import { Icon } from "react-native-paper";
import { Fragment } from "react";

//Se utiliza el componente Stack, el cual funciona como un estilo de pila, donde el navegador tiene el concepto de pila
//con la utilizacion del componente, adopta las navegacion conforme a la estructura y jeraquizacion de los archivos

export default function TabsLayout(){
  return (
    <Fragment>
  
  
    <Tabs  screenOptions={{headerShown:false}}>
      <Tabs.Screen
        name="index"
        options={{
          title:"inicio",
          headerShown:false,          
          headerTintColor:'blue',
          tabBarActiveTintColor:"blue",
           tabBarIcon: ({ color, size, focused }) => (
            <Ionicons
              name={focused ? "home" : "home-outline"}
              size={size}
              color={color}
            />
          ),       
        }}
      />

      <Tabs.Screen
        name="buscar"
        options={{
          title:"buscar",
          headerShown:true,
          headerTitle:"buscar",
          tabBarLabel:"buscar",
          headerTintColor:'blue',
          tabBarActiveTintColor:"blue",
           tabBarIcon: ({ color, size, focused }) => (
            <Ionicons
              name={focused ? "search" : "search-outline"}
              size={size}
              color={color}
            />
          ),       
        }}
      />

      <Tabs.Screen
        name="favoritos"
        options={{
          title:"favorito",
          headerShown:true,
          headerTitle:"favorito",
          tabBarLabel:"favorito",
          headerTintColor:'blue',
          tabBarActiveTintColor:"blue",
           tabBarIcon: ({ color, size, focused }) => (
            <Ionicons
              name={focused ? "heart" : "heart-outline"}
              size={size}
              color={color}
            />
          ),       
        }}
      />




    </Tabs>
  </Fragment>)
  
}