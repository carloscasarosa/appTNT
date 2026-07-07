import { useQuery } from "@tanstack/react-query";
import { getProductsByLabel } from "@/service/getProductByCategoria"

export function useProductsByLabel(label: string) {
  return useQuery({
    queryKey: ["products-by-label", label],
    queryFn: () => getProductsByLabel(label),
    enabled: !!label,
  });
}