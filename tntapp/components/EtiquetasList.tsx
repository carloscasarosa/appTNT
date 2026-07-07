import React from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";
import { etiquetas } from "@/src/data/etiquetas";
import { AppRoute, buildRoute, ROUTES } from "@/src/navigation/routes";
import { useRouter } from "expo-router";

export default function EtiquetaList() {
  return (
    <View style={styles.container}>
      <SeccionList //componente que se va reutilizando
        title="ETIQUETAS"
        items={etiquetas}
        route={ROUTES.ETIQUETA}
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
    router.push(buildRoute(route, { nombre: item.id }));
  };

  //COMPONENTE DE LA VISTA
  return (
    <View style={styles.listBlock}>
      <Text style={styles.listTitle}>Explorar Sabores</Text>
      <View style={styles.itemsContainer}>
        {items.map((item) => (
          <Pressable
            key={item.id}
            style={[styles.itemButton,{ backgroundColor: item.color }]}
            onPress={() => navToListItem(item)}
          >
            <Text style={styles.cardText}>{item.nombre}</Text>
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
  itemButton: {
    backgroundColor: "#f0f4f8",
    borderWidth: 1,
    borderColor: "#cbd5e1",
    borderRadius: 999,
    paddingVertical: 10,
    paddingHorizontal: 10,
    marginBottom:20,
  },
});
