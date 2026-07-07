import { Image } from "expo-image";
import { Stack, useLocalSearchParams } from "expo-router";
import { Fragment } from "react";
import { View, Text, StyleSheet, ScrollView, FlatList } from "react-native";

import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import AntDesign from "@expo/vector-icons/AntDesign";
import { useProduct } from "@/hooks/useProduct";
import { getNutrients } from "@/components/getNutrientes";

type ProductParams = {
  id: string;
};

export default function ProductId() {
  const { id } = useLocalSearchParams<ProductParams>();

  const { data: product, isLoading } = useProduct(id);
  console.log("un producto", product);
  if (isLoading) {
    return (
      <>
        <View>
          <MaterialCommunityIcons
            name="loading"
            size={50}
            color="green"
            style={styles.loadingIcon}
          />
          <Text style={styles.loadingText}>Cargando producto...</Text>
        </View>
      </>
    );
  }

  if (!product) {
    return (
      <>
        <View>
          <Text>Producto no encontrado</Text>
        </View>
      </>
    );
  }
  const nutrientes = getNutrients(product ?? {});
  return (
    <Fragment>
      <ScrollView style={styles.container}>
        <Stack.Screen options={{ title: "Producto" }} />


        <Image
          style={styles.imagen}
          source={product.image_front_url}
          contentFit="cover"
          transition={1000}
        />

        <View style={styles.heartContent}>
          <MaterialCommunityIcons name="cards-heart" size={24} color="green" />
        </View>

        <View style={styles.card}>
          <Text style={styles.textMarca}>{product.brands}</Text>
          <Text style={styles.textNombre}>{product.product_name}</Text>

          <View style={styles.nutriEco}>
            <View style={styles.nutri}>
              <Text style={{ fontSize: 10 }}> NUTRI-SCORE</Text>
              <Text
                style={[
                  styles.item,
                  { backgroundColor: "green", color: "white" },
                ]}
              >
                {product.nutriscore_grade}
              </Text>
            </View>

            <View style={styles.nova}>
              <Text style={{ fontSize: 10 }}> NOVA-GRUP </Text>
              <Text
                style={[styles.item, { backgroundColor: "rgb(208, 255, 0)" }]}
              >
                {product.nova_group ?? "-"}
              </Text>
            </View>

            <View style={styles.eco}>
              <Text style={{ fontSize: 10 }}> ECO-SCORE </Text>
              <Text
                style={[
                  styles.itemEco,
                  { backgroundColor: "rgb(50, 248, 11)", color: "white" },
                ]}
              >
                {product.ecoscore_grade?.toUpperCase() ?? "-"}
                <MaterialCommunityIcons
                  name="leaf-circle"
                  size={20}
                  color="white"
                />
              </Text>
            </View>
          </View>

          <FlatList
            data={product.ingredients ?? []}
            horizontal
            style={{ maxHeight: 250 }}
            showsHorizontalScrollIndicator={false}
            keyExtractor={(item, index) => `${item.text}-${index}`}
            renderItem={({ item }) => (
              <View style={styles.flatContainer}>
                <Text style={styles.flatItem}>{item.text}</Text>
              </View>
            )}
          />
        </View>
        <View style={styles.cardIngredientes}>
          <Text style={styles.textNombre}>
            <AntDesign name="bg-colors" size={24} color="green" /> Ingredientes
          </Text>

          <Text style={styles.textMarca}>
            {" "}
            {product.ingredients_text || "Sin información"}
          </Text>
        </View>

        <View style={styles.cardNutrientes}>
          <Text style={{ fontSize: 15, fontWeight: "bold" }}>
            Valor Nutricional (per 100ml)
          </Text>
          {nutrientes.map((item, i) => (
            <View key={i} style={styles.itemNutiente}>
              <Text>{item.label}</Text>

              <Text style={{ fontWeight: "bold" }}>{item.value}</Text>
            </View>
          ))}

          {/* {nutrientes.map((item) => (
            <View key={item.nombre} style={styles.itemNutiente}>
              <Text>{item.nombre}</Text>

              <Text style={{ fontWeight: "bold" }}>
                {item.valor ?? "-"} {item.valor != null ? item.unidad : ""}
              </Text>
            </View>
          ))} */}
        </View>
      </ScrollView>
    </Fragment>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "column",
    padding: 10,
  },
  error: {
    color: "red",
    fontSize: 30,
  },

  imagen: {
    width: 300,
    height: 300,
    alignSelf: "center",
    marginBottom: 310,
  },

  heartContent: {
    position: "absolute", //permite mover los componentes por encima de la imagen
    bottom: 830,
    right: 50,
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: "white",
    justifyContent: "center",
    alignItems: "center",
  },

  card: {
    position: "absolute", //permite mover los componentes por encima de la imagen
    top: 250,
    left: 50,

    height: 350,
    width: 280,
    backgroundColor: "#eceeec",
    borderRadius: 30,
    padding: 20,
    marginBottom: 300,
  },

  textMarca: {
    padding: 5,
  },

  textNombre: {
    fontSize: 30,
  },

  nutri: {
    padding: 10,
    width: 80,
    backgroundColor: "#dce0dc",
    borderRadius: 10,
  },

  eco: {
    padding: 10,
    width: 80,
    backgroundColor: "#dce0dc",
    borderRadius: 10,
  },
  nova: {
    padding: 10,
    width: 80,
    backgroundColor: "#dce0dc",
    borderRadius: 10,
  },
  nutriEco: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 10,
    paddingTop: 20,
  },
  item: {
    alignSelf: "center",
    height: 30,
    width: 30,
    fontSize: 20,

    paddingLeft: 10,
    margin: 5,
  },
  itemEco: {
    alignSelf: "center",
    height: 30,
    width: 50,
    fontSize: 20,

    paddingLeft: 10,
    margin: 5,
  },
  flatContainer: {
    flex: 1,
    padding: 10,
  },
  flatItem: {
    backgroundColor: "#1f521f74",
    padding: 5,
  },
  cardIngredientes: {
    padding: 20,
    borderRadius: 30,
    height: 150,
    width: 280,
    marginLeft: 45,
    backgroundColor: "#eceeec",
  },

  cardNutrientes: {
    marginTop: 20,
    padding: 20,
    borderRadius: 30,
    height: 300,
    width: 280,
    marginLeft: 45,
    backgroundColor: "#eceeec",
  },
  listNutrientes: {
    flexDirection: "row",
    backgroundColor: "#939793",
  },
  itemNutiente: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 10,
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
