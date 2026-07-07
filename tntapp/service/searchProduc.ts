export async function getProductById(id: string) {
    const response = await fetch(
    `https://world.openfoodfacts.org/api/v2/product/${id}`,
    {
      headers: {
        "User-Agent": "AppComida",
      },
    }
  );

  if (!response.ok) {
    throw new Error("Error al obtener el producto");
  }

  const data = await response.json();

  return data.product;
}