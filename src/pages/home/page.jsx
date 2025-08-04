import React from 'react'
import { Produtos } from '../../components/todos-produtos'

const HomePage = () => {
  return (
    <main className='pb-8'>
      <div className='mx-auto'>
        <div className='w-full bg-black text-[#fff9f6] text-custom-1 text-center py-4 sm:py-10 sm:py-20 h-[450px] sm:h-[520px]'>
          <h1 className='uppercase text-3xl sm:text-6xl'>Produtos</h1>
          <p className='text-sm sm:text-base mx-auto px-8 sm:max-w-[60%] my-10'>
            Lorem ipsum Lorem ipsum Lorem ipsum Lorem ipsum Lorem ipsum Lorem ipsum Lorem ipsum Lorem ipsum
          </p>
        </div>
      </div>
      <section className='full-w overflow-hidden mx-auto text-center mt-[-200px] sm:mt-[-130px] px-10'>
        <ul className='grid sm:grid-cols-3 gap-6 grid-flow-row'>
          {<Produtos />}
        </ul>
        
      </section>
    </main>
  )
}

export default HomePage