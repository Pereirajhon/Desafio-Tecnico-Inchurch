
import { useProdutosHook } from '../hooks/useProdutos'
import LoadingSpinner from './loading-spinner'
import ProdutoCard from './produto-card'


export const Produtos = () => {
    const {data, isLoading } = useProdutosHook()

    console.log(data)
    
    if(isLoading) <LoadingSpinner />
    

  return (
    <>
        {data && data.products.map(produto => (
            <li key={produto.id} className='relative'>
                <ProdutoCard 
                    id= {produto.id} 
                    price = {produto.price} 
                    category= {produto.category} 
                    title={produto.title}  
                    images= {produto.images} 
                />
            </li>
        )
        )
            
        }
    </>
  )
}

