
import Menu from "@/components/Menu";
import { useLocalSearchParams} from "expo-router";
import { Fragment } from "react";
import ProductoMarcaListado from "@/components/EtiquetasListado";

  type CategoriaParams = {
    nombre: string;
  };

  export default function Categoria() {
    const { nombre } = useLocalSearchParams<CategoriaParams>();
    console.log('nombre:', nombre)

    return (
      <Fragment> 
        <Menu />
        <ProductoMarcaListado nombre={nombre} />
    </Fragment> 
  )};

