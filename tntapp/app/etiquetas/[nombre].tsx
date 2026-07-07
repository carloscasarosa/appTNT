import EtiquetaListado from "@/components/EtiquetasListado";

import Menu from "@/components/Menu";
import { useLocalSearchParams} from "expo-router";
import React, { Fragment } from "react";


  type LabelParams = {
    nombre: string;
  };

  export default function Label() {
    const { nombre } = useLocalSearchParams<LabelParams>();
    
    return (
      <Fragment> 
        <Menu />
        <EtiquetaListado nombre={nombre} />
    </Fragment> 
  )};
