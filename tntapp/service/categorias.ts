
export interface ProductSearchResponse {
  count: number;
  page: number;
  page_count: number;
  page_size: number;
  products: Product[];
  skip: number;
}


export async function getProductsByCategory(category: string): Promise<ProductSearchResponse> {
  
  console.log('categoria', category)
  
  const baseUrl = "https://world.openfoodfacts.org/api";

  console.log('category',category)
  const params = new URLSearchParams({
    categories_tags: category, 
    //lc: "es",
    page_size: "20",
    page: "1",
  });

  const response = await fetch(`${baseUrl}/v2/search?${params.toString()}`, {
    headers: { 'User-Agent': ' app - UNTDF TNT 2026' },
  });

  if (!response.ok) {
    throw new Error(`Error HTTP: ${response.status}`);
  }

  const data = await response.json();
  console.log("datos desde la api",data)
  return data.products ?? [];
}






