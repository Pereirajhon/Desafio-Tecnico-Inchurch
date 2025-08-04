import Navbar from './components/navbar'
import { RouterProvider } from 'react-router-dom'
import HomePage from './pages/home/page'
import { rotas } from './rotas'


function App() {


  return (
    <>
      <RouterProvider router={rotas} />
    </>
  )
}

export default App
