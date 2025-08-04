import {api} from '@/Services/Api'
import {useQuery} from '@tanstack/react-query'

export const useProdutosHook = () => {
  
  const {data, isError, error} = useQuery({
    queryKey:['produtos'], 
    queryFn: async() => {
      const res = await api.get('')
      return res.data
    }
  })

    
   
  return {
    data,
    isError,
    error
    
  }
  
}