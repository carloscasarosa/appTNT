
export async function getProductsByLabel(label: string) {
  const params = new URLSearchParams({
    search_terms: "",
    labels_tags: label.toLowerCase(),
    page_size: "50",
    fields:
      "code,product_name,image_front_url,brands,nutriscore_grade,ecoscore_grade",
  });

  const response = await fetch(
    `https://world.openfoodfacts.org/api/v2/search?${params.toString()}`,
    {
      headers: {
        "User-Agent": "app - UNTDF TNT 2026",
      },
    },
  );

  if (!response.ok) {
    throw new Error("Error buscando productos");
  }

  const data = await response.json();

  return data.products ?? [];
}
