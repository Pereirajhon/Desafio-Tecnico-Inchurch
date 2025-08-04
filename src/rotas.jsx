import { createBrowserRouter } from "react-router-dom";
import AppLayout  from "./pages/_Layouts/_App.jsx";
import HomePage from "./pages/home/page.jsx";
import ProdutoPage from "./pages/produto/page.jsx";
import NotFound from "./pages/NotFound/page.jsx";
import NotFoundPage from "./pages/NotFound/page.jsx";


export const rotas = createBrowserRouter([
    {
      path: '/',
      element: <AppLayout/>,
      errorElement: <NotFoundPage/> ,
      
      
      children: [
        {
          path: '/',
          element: <HomePage/>,
        },
        {
          path: '/produto/:id',
          element: <ProdutoPage/>,
        },
      ],
    },
    //{
   //   path: '/admin',
   //   element: <RotasProtegidas role='ADMIN' />,
   //   children: [

    //  ],
  
   // },
  ])