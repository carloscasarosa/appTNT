import greenJuice from "@/src/img/greenJuice.jpg"
import oatMilk from "@/src/img/oatMilk.jpg"
import colaZero from "@/src/img/colaZero.jpg"
import orangeJuice from "@/src/img/orangeJuice.jpg"
import kombucha from "@/src/img/kombucha.jpg"
import coconutWater from "@/src/img/coconutWater.jpg"
import almondMilk from "@/src/img/almondMilk.jpg"
import sparklingTea from "@/src/img/sparklingTea.jpg"
import berrySmoothie from "@/src/img/berrySmoothie.jpg"
import lemonade from "@/src/img/lemonade.jpg"

export type Bebida={
    id:string,
    nombre:string,
    marca:string,
    descripcion:string,
    imagen:any,
    ingredientes: string[],
    nutrientes: {
        energia: string;
        grasa: string;
        proteina: string;
        carbohidratos: string;
        azucar: string;
        fibra: string;
    };

  gluten: boolean;

  nutriScore: "A" | "B" | "C" | "D" | "E";

  ecoScore: "A" | "B" | "C";

  novaGruo: "1" | "2" | "3";
  categoria: string;
}


export const bebidas: Bebida[] = [
  {id: "organic-kale-ginger",nombre: "Organic Cold Pressed Kale & Ginger",marca: "GREEN GARDEM CO.",
   descripcion: "Jugo prensado en frío con kale, jengibre y manzana verde.", imagen: greenJuice,
   ingredientes: [
      "Agua",
      "Kale",
      "Jengibre",
      "Manzana verde",
      "Limón",
    ],
    nutrientes: {
      energia: "46 kcal",
      grasa: "0.2 g",
      proteina: "1.8 g",
      carbohidratos: "8.1 g",
      azucar: "5.2 g",
      fibra: "2.1 g",
    },
    gluten: false,
    nutriScore: "A",
    ecoScore: "A",
    categoria: "jugos",
    novaGruo: "1",
  },

  {id: "oatly-original", nombre: "The Original Oatly Oat Milk",marca: "OATLY",
    descripcion:"Bebida vegetal de avena enriquecida con vitaminas.",imagen: oatMilk,
    ingredientes: [
      "Agua",
      "Avena",
      "Aceite de colza",
      "Calcio",
      "Vitaminas D2 y B12",
    ],
    nutrientes: {
      energia: "193 kJ",
      grasa: "1.5 g",
      proteina: "1.0 g",
      carbohidratos: "6.7 g",
      azucar: "4.1 g",
      fibra: "0.8 g",
    },
    gluten: true,
    nutriScore: "A",
    ecoScore: "A",
    categoria: "leches-vegetales",
    novaGruo: "1",
  },

  {id: "cola-zero",nombre: "Zero Sugar Cola",marca: "FRESH COLA",
   descripcion:"Gaseosa cola sin azúcar y baja en calorías.",imagen: colaZero,
    ingredientes: [
      "Agua carbonatada",
      "Cafeína",
      "Color caramelo",
      "Edulcorantes",
    ],
    nutrientes: {
      energia: "2 kcal",
      grasa: "0 g",
      proteina: "0 g",
      carbohidratos: "0.3 g",
      azucar: "0 g",
      fibra: "0 g",
    },
    gluten: false,nutriScore: "B", ecoScore: "B", categoria: "gaseosas",novaGruo: "1",
  },

  {id: "orange-juice",nombre: "Fresh Orange Juice", marca: "NATURE SQUEEZE",
   descripcion: "Jugo natural de naranja exprimida.", imagen: orangeJuice,
    ingredientes: [
      "Jugo de naranja",
    ],
    nutrientes: {
      energia: "52 kcal",
      grasa: "0.1 g",
      proteina: "0.7 g",
      carbohidratos: "10.4 g",
      azucar: "8.8 g",
      fibra: "0.5 g",
    },
    gluten: false, nutriScore: "A", ecoScore: "A", categoria: "jugos",novaGruo: "1",
  },

  {id: "kombucha-berry", nombre: "Berry Kombucha", marca: "WILD FERMENTS",
   descripcion: "Té fermentado sabor frutos rojos.", imagen: kombucha,
    ingredientes: [
      "Té negro",
      "Cultivos vivos",
      "Frutos rojos",
      "Azúcar orgánica",
    ],

    nutrientes: {
      energia: "24 kcal",
      grasa: "0 g",
      proteina: "0.2 g",
      carbohidratos: "5.1 g",
      azucar: "3.9 g",
      fibra: "0 g",
    },

    gluten: false,nutriScore: "B",ecoScore: "A",categoria: "fermentados",novaGruo: "1",
  },

  {id: "coconut-water", nombre: "Pure Coconut Water", marca: "TROPICAL DROP",
    descripcion: "Agua de coco natural hidratante.", imagen: coconutWater,
    ingredientes: [
      "Agua de coco",
    ],
    nutrientes: {
      energia: "19 kcal",
      grasa: "0 g",
      proteina: "0.5 g",
      carbohidratos: "4.3 g",
      azucar: "3.8 g",
      fibra: "0 g",
    },

    gluten: false, nutriScore: "A", ecoScore: "A", categoria: "hidratacion",novaGruo: "1",
  },

  {id: "almond-milk", nombre: "Unsweetened Almond Milk", marca: "NUTTY LIFE", descripcion:"Leche vegetal de almendras sin azúcar.",
   imagen: almondMilk,
    ingredientes: [
      "Agua",
      "Almendras",
      "Calcio",
      "Vitamina E",
    ],
    nutrientes: {
      energia: "15 kcal",
      grasa: "1.1 g",
      proteina: "0.4 g",
      carbohidratos: "0.3 g",
      azucar: "0 g",
      fibra: "0.2 g",
    },
    gluten: false,nutriScore: "A", ecoScore: "A", categoria: "leches-vegetales",novaGruo: "1",
  },

  {id: "sparkling-tea",nombre: "Sparkling Botanical Tea",marca: "MIST & FLORA",
    descripcion: "Infusión botánica carbonatada.",imagen: sparklingTea,
    ingredientes: [
      "Té blanco",
      "Botánicos",
      "Agua carbonatada",
    ],
    nutrientes: {
      energia: "18 kcal",
      grasa: "0 g",
      proteina: "0 g",
      carbohidratos: "4.2 g",
      azucar: "3.1 g",
      fibra: "0 g",
    },
    gluten: false, nutriScore: "B",ecoScore: "B", categoria: "te",novaGruo: "1",
  },

  {id: "berry-smoothie", nombre: "Berry Protein Smoothie", marca: "FIT BLEND",
    descripcion: "Smoothie proteico de frutos rojos.", imagen: berrySmoothie,
    ingredientes: [
      "Frutilla",
      "Arándanos",
      "Proteína vegetal",
      "Banana",
    ],
    nutrientes: {
      energia: "120 kcal",
      grasa: "1.9 g",
      proteina: "12 g",
      carbohidratos: "14 g",
      azucar: "8 g",
      fibra: "4 g",
    },
    gluten: false, nutriScore: "A",ecoScore: "A", categoria: "smoothies",novaGruo: "1",
  },

  {id: "mint-lemonade", nombre: "Fresh Mint Lemonade", marca: "SUNNY DRINKS", descripcion: "Limonada natural con menta.",
    imagen: lemonade,
    ingredientes: [
      "Agua",
      "Limón",
      "Menta",
      "Azúcar de caña",
    ],
    nutrientes: {
      energia: "38 kcal",
      grasa: "0 g",
      proteina: "0.1 g",
      carbohidratos: "9.2 g",
      azucar: "7.4 g",
      fibra: "0.3 g",
    },
    gluten: false,nutriScore: "B",ecoScore: "A",categoria: "limonadas",novaGruo: "1",
  },

];