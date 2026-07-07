import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { TextInput } from "react-native-paper";
import { AppRoute, buildRoute, ROUTES } from "@/src/navigation/routes";
import AntDesign from "@expo/vector-icons/AntDesign";
import { Stack, useRouter } from "expo-router";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { Image } from "expo-image";
import { Fragment, useEffect, useState } from "react";
import { useMarca } from "@/hooks/useBrands";
import { useProductsByMarca } from "@/hooks/useProductByMarca";

type ProductoProps = {
  nombre: string;
};

export default function MarcaListado({ nombre }: ProductoProps) {
  const [marcaSeleccionada, setMarcaSeleccionada] = useState("");

  const { data: marcas} = useMarca(nombre);
  console.log('marcas', marcas)


 useEffect(() => {
  if (marcas && marcas.length > 0) {
    setMarcaSeleccionada(marcas[0]);
  }
}, [marcas]);

    //si hay marcas, las busca por la primera de la lista
  const { data: productos, isLoading: isLoadingProductos } = useProductsByMarca(marcaSeleccionada);
    
  const products =
    productos?.map((item: any) => ({
      id: item.code,
      nombre: item.product_name,
      imagen: item.image_front_url,
      marca: item.brands,
      nutriScore: item.nutriscore_grade,
      ecoScore: item.ecoscore_grade,
    })) ?? [];
  if (isLoadingProductos) {
    return (
      <View style={styles.loadingContainer}>
        <MaterialCommunityIcons
          name="loading"
          size={50}
          color="green"
          style={styles.loadingIcon}
        />
        <Text style={styles.loadingText}>Cargando producto...</Text>
      </View>
    );
  }
  return (
    <Fragment>
      <View style={{ padding: 20 }}>
        <Text style={[styles.cardText, { fontSize: 30 }]}> {nombre}</Text>
        <Text style={{ paddingLeft: 20 }}> {products.length} productos</Text>
        <TextInput
          label="Buscar producto"
          mode="outlined"
          placeholder="Ej: Coca Cola"
          style={styles.input}
        />
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.container}>
          <Stack.Screen options={{ title: nombre }} />
          <SeccionList items={products} route={ROUTES.PRODUCTO} />
        </View>
      </ScrollView>
    </Fragment>
  );
}

//estructura de un item
type ListItem = {
  id: string;
  nombre: string;
  imagen: string;
  nutriScore: string;
  ecoScore: string;
  marca: string;
};

//props del componente
type SectionListProps = {
  items: ListItem[];
  route: AppRoute;
};

const SeccionList = ({ items, route }: SectionListProps) => {
  const router = useRouter();

  const navToListItem = (item: ListItem) => {
    console.log("route:", route);
    console.log("item:", item.id);
    router.push(buildRoute(route, { id: item.id }));
  };

  //COMPONENTE DE LA VISTA
  return (
    <View style={styles.listBlock}>
      <View style={styles.itemsContainer}>
        {items.map((item) => (
          <Pressable
            key={item.id}
            style={styles.card}
            onPress={() => navToListItem(item)}
          >
            <View style={styles.cardRow}>
              <Image
                style={styles.imagen}
                source={item.imagen}
                contentFit="cover"
                transition={1000}
              />

              <View style={styles.infoContainer}>
                <View style={styles.infoBebidas}>
                  <Text style={styles.cardText}>{item.nombre}</Text>
                  <Text>{item.marca}</Text>
                </View>
                <View style={styles.nutriEco}>
                  <View style={styles.nutri}>
                    <Text> NUTRI-SCORE {item.nutriScore} </Text>
                  </View>

                  <View style={styles.eco}>
                    <Text> ECO-SCORE {item.ecoScore}</Text>
                  </View>
                </View>
              </View>

              <View style={styles.arrowContainer}>
                <AntDesign name="caret-right" size={24} color="black" />
              </View>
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
    paddingTop: 0,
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
  },

  cardText: {
    color: "black",
    fontSize: 15,
    fontWeight: "700",
  },

  input: {
    marginTop: 10,
    backgroundColor: "white",
  },

  listBlock: {
    width: "100%",
    maxWidth: 420,
    gap: 12,
  },

  card: {
    //stilos de la cards
    width: "100%",
    height: 160,

    marginBottom: 16,

    borderRadius: 20,
    flexDirection: "row",
    flexWrap: "wrap",
    backgroundColor: "#b8b1b153",
  },

  cardRow: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  imagen: {
    height: 120,
    width: 120,
    marginTop: 20,
    borderRadius: 20,
    marginHorizontal: 16,
  },
  infoContainer: {
    flex: 1,
    justifyContent: "space-between",
    paddingHorizontal: 12,
  },

  infoBebidas: {
    flex: 1,
    alignSelf: "flex-start",
    paddingTop: 30,
    maxWidth: 200,
  },
  nutri: {
    padding: 10,
    width: 100,
    backgroundColor: "#3bf602",
  },

  eco: {
    padding: 10,
    width: 100,
    backgroundColor: "#9bf99853",
  },
  nutriEco: {
    flexDirection: "row",
    padding: 5,
    paddingTop: 25,
  },
  arrowContainer: {
    justifyContent: "center",
    alignItems: "center",
    paddingRight: 10,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f8f8f8",
  },

  loadingIcon: {
    marginBottom: 15,
  },

  loadingText: {
    fontSize: 18,
    fontWeight: "600",
    color: "#2e7d32",
  },
});
