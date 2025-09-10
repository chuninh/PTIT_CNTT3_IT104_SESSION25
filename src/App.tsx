import { createBrowserRouter, RouterProvider } from "react-router-dom"
import Home from "./components/PTIT_CNTT3_IT04_SS25_EX1/Home"
import Contact from "./components/PTIT_CNTT3_IT04_SS25_EX1/Contact"
import About from "./components/PTIT_CNTT3_IT04_SS25_EX1/About"
import Contact1 from "./components/PTIT_CNTT3_IT04_SS25_EX2/Contact1"
import Login from "./components/PTIT_CNTT3_IT04_SS25_EX3/Login"
import Register from "./components/PTIT_CNTT3_IT04_SS25_EX4/Register"
import NotFound from "./components/PTIT_CNTT3_IT04_SS25_EX5/NotFound"
import Contact2 from "./components/PTIT_CNTT3_IT04_SS25_EX6/Contact2"
import About2 from "./components/PTIT_CNTT3_IT04_SS25_EX6/About2"
import Home2 from "./components/PTIT_CNTT3_IT04_SS25_EX6/Home2"
import HomePage from "./components/PTIT_CNTT3_IT04_SS25_EX7/HomePage"
import CustomLink from "./components/PTIT_CNTT3_IT04_SS25_EX7/CustomLink"
import NotFound1 from "./components/PTIT_CNTT3_IT04_SS25_EX7/NotFound1"
import ListUser from "./components/PTIT_CNTT3_IT04_SS25_EX8/ListUser"


export default function App() {
  const routers = createBrowserRouter([
   {
    path:"/",
    element:<Home></Home>
   },
   {
    path:"/contact",
    element:<Contact></Contact>
   },
   {
    path:"/about",
    element:<About></About>
   },
   {
    path:"/Contact",
    element:<Contact1></Contact1>
   },
   {
    path:"/login",
    element:<Login></Login>
   },
   {
    path:"/register",
    element:<Register></Register>
   },
   {
    path:"*",
    element:<NotFound></NotFound>
   },
   {
    path:"/contact2",
    element:<Contact2></Contact2>
   },
   {
    path:"/about2",
    element:<About2></About2>
   },
   {
    path:"/",
    element:<Home2></Home2>
   },
   {
    path:"/homePage",
    element:<HomePage></HomePage>
   },
   {
    path:"/customLink",
    element:<CustomLink></CustomLink>
   },
   {
    path:"*",
    element:<NotFound1></NotFound1>
   },
   {
    path:"/listUser",
    element:<ListUser></ListUser>
   }

  ])
  return (
    <div>
      <RouterProvider router={routers}></RouterProvider>
    </div>
  )
}
