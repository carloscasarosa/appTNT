export type Etiqueta = {
  id: string;
  nombre: string;
  color: string,
  icon ?: string,
};

export const etiquetas: Etiqueta[] = [
{ id: 'organic', nombre: 'organic', color: "#79d191"},
{ id: 'vegan', nombre: 'vegan', color: "#79d191" },
{ id: 'vegetarian', nombre: 'vegetarian',color: "#79d191"},
{ id: 'gluten-free', nombre: 'gluten-free', color: "#79d191"},
{ id: 'no-added-sugar', nombre: 'no-added-sugar',color: "#79d191"},
{ id: 'fair-trade', nombre: 'fair-trade',color:"#79d191"},
{ id: 'lactose-free', nombre: 'lactose-free',color: "#79d191"},
{ id: 'palm-oil-free', nombre: 'palm-oil-free',color: "#79d191"},
{ id: 'high-fiber', nombre: 'high-fiber',color: "#79d191"},
{ id: 'low-fat', nombre: 'low-fat' ,color: "#79d191"},
];
