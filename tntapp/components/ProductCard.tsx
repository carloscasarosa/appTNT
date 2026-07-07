import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Image } from "expo-image";
import AntDesign from "@expo/vector-icons/AntDesign";
import { Foods } from "@/src/data/productType";
type ProductCardProps = {
  product: Foods;
  onPress: () => void;
};

export default function ProductCard({
  product,
  onPress,
}: ProductCardProps) {
  return (
    <Pressable style={styles.card} onPress={onPress}>
      <View style={styles.cardRow}>
        <Image
          style={styles.imagen}
          source={product.image_front_small_url}
          contentFit="contain"
          transition={500}
        />

        <View style={styles.infoContainer}>
          <View style={styles.infoBebidas}>
            <Text style={styles.cardText}>
              {product.product_name || "Sin nombre"}
            </Text>

            <Text>{product.brands || "Sin marca"}</Text>
          </View>

          <View style={styles.nutriEco}>
            <View style={styles.nutri}>
              <Text>NUTRI {product.nutrition_data_per ?? "-"}</Text>
            </View>

            <View style={styles.eco}>
              <Text>ECO {product.ecoscore_grade ?? "-"}</Text>
            </View>
          </View>
        </View>

        <View style={styles.arrowContainer}>
          <AntDesign name="caret-right" size={22} color="black" />
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    width: "100%",
    height: 160,
    marginBottom: 16,
    borderRadius: 20,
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
    marginHorizontal: 16,
    borderRadius: 20,
  },

  infoContainer: {
    flex: 1,
    justifyContent: "space-between",
    paddingHorizontal: 12,
  },

  infoBebidas: {
    flex: 1,
    justifyContent: "center",
    maxWidth: 200,
  },

  cardText: {
    fontSize: 16,
    fontWeight: "700",
    color: "#000",
  },

  nutriEco: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 15,
  },

  nutri: {
    padding: 8,
    backgroundColor: "#3bf602",
    borderRadius: 8,
  },

  eco: {
    padding: 8,
    backgroundColor: "#9bf99853",
    borderRadius: 8,
  },

  arrowContainer: {
    justifyContent: "center",
    alignItems: "center",
    paddingRight: 12,
  },
});