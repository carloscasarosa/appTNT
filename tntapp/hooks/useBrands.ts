import { useQuery } from '@tanstack/react-query';

import { getBrands } from '@/service/brands';

 
export function useMarca(query: string = '') {
  return useQuery({
    queryKey: ['brands', query],
    queryFn: () => getBrands(query),
    staleTime: 1000 * 60 * 5,
  });
}


