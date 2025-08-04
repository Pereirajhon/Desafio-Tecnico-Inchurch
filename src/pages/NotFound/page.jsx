
import { Link } from 'react-router-dom'

const NotFoundPage = () => {

  return (
    <div className='w-full h-full flex justify-center items-center'>
      <div className='w-full h-full flex flex-col gap-3 items-center justify-center text-center'>
        <h1 className='text-5xl text-red-900'>Error 404 </h1>
        <Link className='text-lg' to='/'>Voltar para o ínicio</Link>
      </div>
        
    </div>
  )
}

export default NotFoundPage