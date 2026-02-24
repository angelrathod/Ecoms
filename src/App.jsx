import React from 'react'
import Navbar from './Components/Navbar'
import Hero from './Components/Hero'
import Mainpage from './Components/Mainpage'
import Contact from './Pages/Contact'
import Button from './Pages/Button'
import ProductDetails from './Components/ProductDetails'
import About from './Pages/About'
import { CartProvider } from "./Context/CartContext";
import Cart from "./Pages/Cart";
import Payment from "./Pages/Payment";
import FormDataPage from './Pages/FormDataPage'







import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";

function App() {

  const router = createBrowserRouter([
    {
      path: "/",
      element: <> <Navbar title="Home" /> <Hero /> </>,
    },
    {
      path: "/product",
      element: <> <Navbar title="Product" /> <Mainpage /> </>,
    },
    {
      path: "/product/:id",
      element: <> <Navbar title="Deatils" /> <ProductDetails /> </>,
    },

    {
      path: "/contact",
      element: <> <Navbar title="Contact" /> <Contact /> </>,

    },

    {
      path: "/about",
      element: <> <Navbar title="About" /> <About /> </>,
    },



    {
      path: "/cart",
      element: <><Navbar title="My Cart" /> <Cart /> </>,
    },
    {
      path: "/payment",
      element: <><Navbar title="Payment" /> <Payment /></>
    },
    {
      path: "/formdata",
      element: <><Navbar title="Form Details" /> <FormDataPage /></>,
    },








  ]);

  return (
    <>

      <CartProvider>

        <RouterProvider router={router} />
      </CartProvider>

    </>
  )
}

export default App
