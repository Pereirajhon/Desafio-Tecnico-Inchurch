import { useQuery } from "@tanstack/react-query"
import { produtoGetId } from "../api/produtosApi"


export const useProdutoId = (id) =>{

    const {data, isLoading} = useQuery({
        queryKey: ['produto', id], 
        queryFn: async() => await produtoGetId(id)
    })
    console.log(data)
    return {data, isLoading}
}