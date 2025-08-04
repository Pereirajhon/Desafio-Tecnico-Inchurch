import { formatarMoeda } from '../../utils/moeda'
import { useParams } from 'react-router-dom'
import { useProdutoId } from '../../hooks/useProdutoId'
import LoadingSpinner from '../../components/loading-spinner'

const ProdutoPage = () => {
 // const {auth:{usuario}} = UseAuthContext()
  const {id} = useParams()

  const {data, isLoading} = useProdutoId(id)

  if(isLoading) return <LoadingSpinner/>

  return (
    <section className='w-full min-h-[600px]'>
        {data && (
        <div className='max-md:p-4 max-md:flex-col w-full mx-auto px-12 mt-12 gap-2 flex justify-items-stretch'>
            <div className='w-full flex justify-center items-center'>
              <img 
                className='w-full max-h-max bg-gray-200 group-hover:scale-110 transition duration-300 ease-in-out ' src={data.images} alt='imagem do produto' 
              />
            </div>
          <div className='w-full py-1 max-md:px-1 px-6 flex flex-col gap-3'>
            <h2 className='text-4xl font-bold'>
              {data.title} 
            </h2>
            <span className='text-gray-800 text-base'>{data.category}</span>
            <strong className='text-xl mt-4' >{formatarMoeda(data.price)}</strong>
            
            <p className='mt-auto text-gray-800 text-base'>{data.description}</p>
            
            <span className='text-gray-900 text-md font-semibold mt-auto'> Quantidade em estoque: {data.stock}</span>
            <button 
              className='mt-auto py-4 px-6 bg-[#86bd00] text-white rounded-lg border-none text-lg font-bold hover:brightness-90 disabled:opacity-50 disabled:cursor-not-allowed"' 
              >Comprar
            </button>
            
          </div>
        </div>
        )}
        
        
    </section>
  )
}

export default ProdutoPage