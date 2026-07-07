export const getNutrients = (product: any) => {
  const n = product?.nutriments || {};

  return [
    {
      label: "Energía",
      value: n["energy-kcal"]
        ? `${n["energy-kcal"]} kcal`
        : n["energy-kj"]
        ? `${n["energy-kj"]} kJ`
        : "-",
    },
    { label: "Grasas", value: `${n.fat ?? 0} g` },
    { label: "Carbohidratos", value: `${n.carbohydrates ?? 0} g` },
    { label: "Azúcares", value: `${n.sugars ?? 0} g` },
    { label: "Proteínas", value: `${n.proteins ?? 0} g` },
    { label: "Fibra", value: `${n.fiber ?? 0} g` },
    { label: "Sal", value: `${n.salt ?? 0} g` },
  ];
};