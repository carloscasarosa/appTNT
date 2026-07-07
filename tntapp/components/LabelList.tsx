import React from "react";
import { View, Text, Pressable, StyleSheet, Image } from "react-native";
import { marcas } from "@/src/data/marcas";
import { Ionicons } from "@expo/vector-icons";
import { AppRoute, buildRoute, ROUTES } from "@/src/navigation/routes";
import { useRouter } from "expo-router";

export default function MarcaList() {
  return (
    <View style={styles.container}>
      <SeccionList //componente que se va reutilizando
        title="MARCAS"
        items={marcas}
        route={ROUTES.MARCA}
      />
    </View>
  );
}

//estructura de un item
type ListItem = {
  id: string;
  nombre: string;
  color: string;
  icon?: any;
};

//props del componente
type SectionListProps = {
  title: string;
  items: ListItem[];
  route: AppRoute;
};

const SeccionList = ({ title, items, route }: SectionListProps) => {
  const router = useRouter();

  const navToListItem = (item: ListItem) => {
    router.push(buildRoute(route, { nombre: item.id }));
  };

  //COMPONENTE DE LA VISTA
  return (
    <View style={styles.listBlock}>
      <Text style={styles.listTitle}>Marcas Internacionales</Text>
      <Text style={styles.subTitle}>Elegidas por su calidad</Text>
      <View style={styles.itemsContainer}>
        {items.map((item) => (
          <Pressable
            key={item.id}
            style={[styles.card, { backgroundColor: item.color }]}
            onPress={() => navToListItem(item)}
          >
            <View style={styles.cardContent}>
            <Image source={item.icon} style={styles.iconImage} />
            <Text style={styles.cardText}>{item.nombre}</Text>
            </View>
          </Pressable>
        
       ))}
       
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    //contenedor principal
    flex: 1,
    padding: 10,
  },
  scrollContainer: {
    //scroll del componente
    padding: 10,
    paddingBottom: 120,
  },

  itemsContainer: {
    //contenedor de las card
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },

  cardText: {
    color: "Black",
    fontSize: 18,
    fontWeight: "700",
    paddingLeft: 10,
    paddingBottom: 10,
    paddingTop:10,

  },
  listBlock: {
    width: "100%",
    maxWidth: 420,
    gap: 12,
  },
  listTitle: {
    fontSize: 24,
    fontWeight: "700",
  },
  subTitle: {
    fontSize: 12,
  },
  card: {
    //stilos de la cards
    width: "48%",
    height: 130,
    marginBottom: 16,
    borderRadius: 20,
    backgroundColor:"#fff",

  padding:16,


  shadowColor:"#000",

  shadowOffset:{
    width:0,
    height:4,
  },

  shadowOpacity:0.15,

  shadowRadius:8,
  },


  iconImage: {
    width: 80,
    height: 80,
    backgroundColor:"blue",
   resizeMode:"contain",
   borderRadius:30,
  },
  cardContent: {
    flex: 1,
    height: "100%",
    justifyContent: "center",
    alignItems:"center",
    marginTop:15,
  },

  text:{
    color:"black",
    alignItems:"center",
  },
});
