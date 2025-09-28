
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './index.css'
import Layout from './components/Layout/Layout'
import Home from './components/Home/Home'
import Travel from './components/Travel/Travel'
import Tech from './components/Tech/Tech'
import Food from './components/Food/Food'
import NotFound from './components/NotFound/NotFound'
const router=createBrowserRouter([
  {path:'', element:<Layout></Layout>,children:[
    {index:'true',element:<Home></Home>},
    {path:'/travel',element:<Travel></Travel>},
    {path:'/tech',element:<Tech></Tech>},
    {path:'/food',element:<Food></Food>},
    {path:'/*',element:<NotFound></NotFound>},
  ]}
])

function App() {

  return (
  <>
    <RouterProvider router={router}></RouterProvider>
  </>
  )
}

export default App
