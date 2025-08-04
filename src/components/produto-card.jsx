import { Link } from "react-router-dom"
import { formatarMoeda } from "../utils/moeda"

const ProdutoCard = ({id, title, images, category, price}) => {
   
  return (
    <>
        <Link to={`produto/${id}`}>
            <div>
                <div className="overflow-hidden relative group w-full h-full bg-gray-200">
                    <img 
                        loading='lazy'
                        width= '560'
                        height= '560'
                        className='object-cover w-full group-hover:scale-110 transition duration-300 ease-in-out undefined' 
                        src={images} 
                        alt="imagem do produto" 
                    />
                </div>
                <div className="text-left p-2">
                    <h3 className='text-xl'>{title}</h3>
                    <p className="text-gray-800 text-sm">{category}</p>
                    <strong className="text-lg mt-3">{formatarMoeda(price)}</strong>
                </div>
                
            </div>
        </Link>
    </>
        
    
  )
}

export default ProdutoCard