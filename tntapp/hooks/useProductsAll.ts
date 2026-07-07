import { useInfiniteQuery } from "@tanstack/react-query";
import { getFoodsByTaxonomyInfinite } from "@/service/food";

export type Taxonomy = "category" | "brand" | "tag";

export function useFoods(
  taxonomy: Taxonomy,
  value: string,
) {
  return useInfiniteQuery({
    queryKey: ["foods", taxonomy, value],

    enabled: value.trim().length > 1,

    initialPageParam: 1,

    queryFn: ({ pageParam }) =>
      getFoodsByTaxonomyInfinite(
        taxonomy,
        value,
        pageParam
      ),

    getNextPageParam: (lastPage) =>
      lastPage.page < lastPage.page_count
        ? lastPage.page + 1
        : undefined,
  });
}