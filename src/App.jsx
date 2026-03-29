import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Applayout from './Layout/Applayout'
import ErrorPage from './Components/ErrorPage'
import Home from './Pages/Home'
import Startup from './Pages/Startup'
import Services from './Pages/Services'
import Architecture from './Pages/Arc'
import Contact from './Pages/Contact'
import Waitlist from './Pages/Watchlist'
import Privacy from './Pages/Privacy'
import Terms from './Pages/Terms'

const App = () => {

  const router=createBrowserRouter([
    {
      path:"/",
      element:<Applayout/>,
      errorElement:<ErrorPage/>,
      children:[
        {
          path:"/",
          element:<Home/>
        },
        {
          path:"/startup",
          element:<Startup/>
        },
        {
          path:"/services",
          element:<Services/>
        },
        {
          path:"/architecture",
          element:<Architecture/>
        },
        {
          path:"/contact",
          element:<Contact/>
        },
        {
          path:"/waitlist",
          element:<Waitlist/>
        },
        {
          path:"/privacy",
          element:<Privacy/>
        },
        {
          path:"/terms",
          element:<Terms/>
        },
      ]
    }
  ])
  
  return (
    <div>
      <RouterProvider router={router}></RouterProvider>
    </div>
  )
}

export default App