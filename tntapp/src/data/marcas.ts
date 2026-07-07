import cocaCola from "../img/cocacola.jpg";
import danone  from "../img/danone.png";
import ferrero from "../img/ferrero.png";
import kelloggs from "../img/kelloggs.png";
import lactalis from "../img/lactalis.png";
import mars from "../img/mars.jpg";
import mondelez from "../img/mondelez.png";
import nestle from "../img/nestle.png";
import pepsi from "../img/pepsi.png";
import unilever from "../img/unilever.png";
export type Marca = {
  id: string;
  nombre: string;
  color: string,
  icon ?: any,
};
//En esta Array, utilizo las imagenes staticas de logos, como iconos

export const marcas: Marca[] = [
  { id: "nestle", nombre: "nestle", color:"#cbd5e1", icon: nestle},
  { id: "coca-cola", nombre: "coca-cola", color:"#cbd5e1", icon: cocaCola },
  { id: "pepsi", nombre: "pepsi",color:"#cbd5e1", icon: pepsi },
  { id: "danone", nombre: "danone", color:"#cbd5e1", icon: danone},
  { id: "kelloggs", nombre: "kelloggs", color:"#cbd5e1", icon:kelloggs },
  { id: "unilever", nombre: "unilever", color:"#cbd5e1", icon: unilever  },
  { id: "mondelez", nombre: "mondelez", color:"#cbd5e1", icon: mondelez },
  { id: "mars", nombre: "mars", color:"#cbd5e1", icon: mars },
  { id: "ferrero", nombre: "ferrero", color:"#cbd5e1", icon: ferrero },
  { id: "lactalis", nombre: "lactalis", color:"#cbd5e1", icon: lactalis },
];
