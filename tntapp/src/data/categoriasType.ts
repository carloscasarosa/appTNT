export type Categoria = {
  id: string;
  nombre: string;
  color: string;
  icon:string;
};


export const categorias: Categoria[] = [
  { id: 'beverages', nombre: 'beverages', color: "#576572", icon: "wine" },
  { id: 'dairies', nombre: 'dairies',color: "#13800d", icon: "water" },
  { id: 'snacks', nombre: 'snacks' ,color: "#054258", icon: "fast-food-outline" },
  { id: 'breakfasts', nombre: 'breakfasts',color: "#b45b1b", icon: "cafe-outline" },
  { id: 'desserts', nombre: 'desserts',color: "#650505", icon: "ice-cream-outline" },
  { id: 'chocolates', nombre: 'chocolates',color: "#74044b", icon: "nutrition-outline" },
  { id: 'biscuits-and-cakes', nombre: 'biscuits-and-cakes',color: "#750505", icon: "pizza-outline" },
  { id: 'cereals-and-potatoes', nombre: 'cereals-and-potatoes',color: "#65ca0c", icon: "leaf-outline" },
  { id: 'meals', nombre: 'meals',color: "#84bd90", icon: "restaurant-outline" },
  { id: 'plant-based-foods', nombre: 'plant-based-foods',color: "#343b42", icon: "leaf-outline" },
];
