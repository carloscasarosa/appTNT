import React, { Fragment } from "react";
import "react-native-reanimated";
import Menu from "@/components/Menu";
import Categorias from "@/components/CategoriaList";
import Etiquetas from "@/components/EtiquetasList";
import Marcas from "@/components/LabelList";
import { ScrollView,StyleSheet, View, Text } from "react-native";

export default function Index() {
  //vista
  return (
    <Fragment>
      {/* MENU */}
      <Menu />
      <View style={styles.header}>
        <Text style={styles.text1}> Sabores cuidadosamente seleccionados</Text>
        <Text style={{fontSize:25}}>El Arte Del Descubrimiento</Text><Text style={[styles.text1,{fontSize:25}]}> Consciente</Text>
      </View>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <Categorias />
        <Etiquetas />
         <Marcas />
      </ScrollView>
    </Fragment>
  );
}

const styles = StyleSheet.create({
    container: {  //contenedor principal
    flex: 1,
    padding: 10,
  },
scrollContainer: {   //scroll del componente
    padding: 10,
    paddingBottom: 120,
  },
  text1:{
    color: "#25ce52",
  
  },
  header:{
    paddingLeft:10,
    paddingTop:0,
  } 
})
