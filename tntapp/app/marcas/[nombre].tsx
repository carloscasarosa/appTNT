import MarcaListado from "@/components/MarcasListado";

import Menu from "@/components/Menu";
import { useLocalSearchParams} from "expo-router";
import React, { Fragment } from "react";


  type LabelParams = {
    nombre: string;
  };

  export default function Brands() {
    const { nombre } = useLocalSearchParams<LabelParams>();
    console.log('estoy en [nombre].tsx:', nombre)

    return (
      <Fragment> 
        <Menu />
        <MarcaListado nombre={nombre} />
    </Fragment> 
  )};
