export async function getProductByCode(code: string) {
const baseUrl= 'https://world.openfoodfacts.org/api'
  const url = `${baseUrl}/v3/product/${code}`;

  //parametros de busqueda
  const params = new URLSearchParams({
    product_type: "food",
    lc: "es",
    limit: "20",
  });

  const response = await fetch(`${url}?${params.toString()}`, {
    headers: {
      "User-Agent": "tnt-2026-UNTDF", // OFF
    },
  });

  if (!response.ok) {
    throw new Error(`Error HTTP: ${response.status}`);
  }

  const data = (await response.json());

  if (data.status !== 'success' || !data.product) {
    throw new Error(`Producto ${code} no encontrado`);
  }
 
  return data.product;
}