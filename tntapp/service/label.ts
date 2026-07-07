export async function getLabels(query: string = ""): Promise<string[]> {
   console.log('query', query)

   const baseUrl = "https://world.openfoodfacts.net/api/v3/taxonomy_suggestions";

  const params = new URLSearchParams({
    tagtype: "categories",
    lc: "es",
    string: query,
    limit: "20",
  });

  console.debug("Called", `${baseUrl}?${params.toString()}`);

  const response = await fetch(`${baseUrl}?${params.toString()}`, {
    headers: {
      "User-Agent": "tnt-alimentos-2026-UNTDF", // OFF
    },
  });

  console.debug(response);

  if (!response.ok) {
    throw new Error(`Error HTTP: ${response.status}`);
  }

  const data = await response.json();

  return data.suggestions ?? [];
}

//   const baseUrl = "https://world.openfoodfacts.org/api";

//   const url = `${baseUrl}/v3/taxonomy_suggestions`;
//   //console.log(url)

//   const params = new URLSearchParams({
//     tagtype: "labels",
//     lc: "en",
//     string: query,
//     limit: "50",
//   });

//   const response = await fetch(`${url}?${params.toString()}`);

//   const data = await response.json();
//   return data.suggestions ?? [];
// }
