import { useQuery } from "@tanstack/react-query";
import { getProductById } from "../service/searchProduc";

export function useProduct(id: string) {
  return useQuery({
    queryKey: ["product", id],
    enabled: !!id,
    queryFn: () => getProductById(id),
  });
}