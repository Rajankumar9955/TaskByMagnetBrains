
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Layout from './Layout'
import Home from './pages/Home'
import AddProduct from './pages/add_product'
import CartItems from './pages/CartItems'
import CheckoutForm from './pages/CheckOutForm'
import Success from './pages/success'
import Cancel from './pages/cancel'


const App = () => {
  return (
    <>
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Layout/>}>
          <Route index element={<Home/>}/>
          <Route path='home' element={<Home/>}/>
          <Route path='insertProduct' element={<AddProduct/>}/>
          <Route path='cartitems' element={<CartItems/>}/>
          <Route path='checkout' element={<CheckoutForm/>}/>
          <Route path='success' element={<Success/>}/>
          <Route path='cancel' element={<Cancel/>}/>
        </Route>
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App