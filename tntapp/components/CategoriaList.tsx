import React from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";
import { categorias } from "../src/data/categoriasType";
import { Ionicons } from "@expo/vector-icons";
import { AppRoute, buildRoute, ROUTES } from "@/src/navigation/routes";
import { useRouter } from "expo-router";
import { LinearGradient } from 'expo-linear-gradient';

export default function CategoriaList() {
  return (
    <View style={styles.container}>
      <SeccionList //componente que se va reutilizando
        title="Categorias"
        items={categorias}
        route={ROUTES.CATEGORIA}
      />
    </View>
  );
}

//estructura de un item
type ListItem = {
  id: string;
  nombre: string;
  color: string;
  icon?: string;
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
  router.push(
    buildRoute(route, {nombre: item.id})
  );
};
  //COMPONENTE DE LA VISTA
  return (
    <View style={styles.listBlock}>
      <Text style={styles.listTitle}>{title}</Text>
      <View style={styles.itemsContainer}>
        {items.map((item) => (
          <Pressable
            key={item.id}
            style={styles.card}
            onPress={() => navToListItem(item)}
          >
            <LinearGradient
              colors={[item.color, "#000000"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.gradient}
            >            
            <View style={styles.cardContent}>
              <Ionicons
                name={item.icon as any}
                size={32}
                color="rgba(255,255,255,0.5)"
                style={styles.icon}
              />

              <Text style={styles.cardText}>{item.nombre}</Text>
            </View>
            </LinearGradient>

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

  card: {
    //stilos de la cards
    width: "48%",
    height: 160,

    marginBottom: 16,

    borderRadius: 20,
  },

  cardContent: {
    flex: 1,
    height: "100%",
    justifyContent: "space-between",
  },

  icon: {
    alignSelf: "flex-end",
    paddingRight: 10,
    paddingTop: 10,
  },

  cardText: {
    color: "white",
    fontSize: 18,
    fontWeight: "700",
    paddingLeft: 10,
    paddingBottom: 10,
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
  gradient: {
  flex: 1,
  borderRadius: 20,
  padding: 10,
},
});
