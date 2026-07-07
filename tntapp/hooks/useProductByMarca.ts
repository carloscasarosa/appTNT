import { getProductsByBrands } from "@/service/getProductByMarca";
import { useQuery } from "@tanstack/react-query";


export function useProductsByMarca(brands: string) {
  return useQuery({
    queryKey: ["products-by-brands", brands],
    queryFn: () => getProductsByBrands(brands),
    enabled: !!brands,
  });
}