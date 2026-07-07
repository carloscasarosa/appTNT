export async function getBrands(query: string = ""): Promise<string[]> {
  const baseUrl = "https://world.openfoodfacts.org/api";

  const url = `${baseUrl}/v3/taxonomy_suggestions`;
  //console.log(url)

  const params = new URLSearchParams({
    tagtype: "brands",
    lc: "en",
    string: query,
    limit: "50",
  });

  const response = await fetch(`${url}?${params.toString()}`);

  const data = await response.json();
  return data.suggestions ?? [];
}
