import { useEffect } from "react";
import {
  ActivityIndicator,
  FlatList,
  Text,
  View,
  StyleSheet,
} from "react-native";
import { useRouter } from "expo-router";

import { useFoods } from "@/hooks/useProductsAll";
import ProductCard from "./ProductCard";
import { buildRoute, ROUTES } from "@/src/navigation/routes";

type Props = {
  search: string;
};

export default function ResultSearch({ search }: Props) {
  const router = useRouter();


  const categorias = useFoods("category", search);
  const marcas = useFoods("brand", search);
  const etiquetas = useFoods("tag", search);


  const productosCategorias =
    categorias.data?.pages.flatMap((page) => page.products) ?? [];

  const productosMarcas =
    marcas.data?.pages.flatMap((page) => page.products) ?? [];

  const productosEtiquetas =
    etiquetas.data?.pages.flatMap((page) => page.products) ?? [];

  
  const products = Array.from(
    new Map(
      [...productosCategorias, ...productosMarcas, ...productosEtiquetas].map(
        (product) => [product.code, product],
      ),
    ).values(),
  );

  
  const isLoading =
    categorias.isLoading || marcas.isLoading || etiquetas.isLoading;

  const isError = categorias.isError || marcas.isError || etiquetas.isError;

  if (!search.trim()) {
    return null;
  }

  if (isLoading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="green" />
      </View>
    );
  }

  if (isError) {
    return (
      <View style={styles.center}>
        <Text>Error buscando productos</Text>
      </View>
    );
  }

  if (products.length === 0) {
    return (
      <View style={styles.center}>
        <Text>No se encontraron productos</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={products}
      keyExtractor={(item) => item.code}
      contentContainerStyle={styles.list}
      renderItem={({ item }) => (
        <ProductCard
          product={item}
          onPress={() =>
            router.push(
              buildRoute(ROUTES.PRODUCTO, {
                id: item.code,
              }),
            )
          }
        />
      )}
      onEndReachedThreshold={0.5}
      onEndReached={() => {
        if (categorias.hasNextPage && !categorias.isFetchingNextPage) {
          categorias.fetchNextPage();
        }

        if (marcas.hasNextPage && !marcas.isFetchingNextPage) {
          marcas.fetchNextPage();
        }

        if (etiquetas.hasNextPage && !etiquetas.isFetchingNextPage) {
          etiquetas.fetchNextPage();
        }
      }}
      ListFooterComponent={
        categorias.isFetchingNextPage ||
        marcas.isFetchingNextPage ||
        etiquetas.isFetchingNextPage ? (
          <ActivityIndicator size="large" color="green" />
        ) : null
      }
    />
  );
}

const styles = StyleSheet.create({
  center: {
    padding: 20,
    alignItems: "center",
  },

  list: {
    padding: 10,
    paddingBottom: 100,
    gap: 10,
  },
});
