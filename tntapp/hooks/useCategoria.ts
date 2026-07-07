import { useQuery } from '@tanstack/react-query';

import { getProductsByCategory } from '../service/categorias'


// //Busca productos por categoria
export function useCategorias(categoria: string){  
  const response = useQuery({
    queryKey: ["products", categoria],
    staleTime: 2_000, 
    queryFn: async () =>{
      // la función searchProducts es la que hace la llamada a la API para buscar productos por categoria
      return await getProductsByCategory(categoria); 
    },
  });

  return response;
}