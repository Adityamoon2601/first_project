import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'

import Header from './assets/Header'
import Footer from './assets/Footer'

import Signup from './assets/Signup'
import Signin from './assets/Signin'
import Home from './assets/Home'
import Cartitems from './assets/Cartitems'
import Forgotpassword from './assets/Forgotpassword'
import Search from './assets/Search'

import PrivateRoute from './assets/PrivateRoutes'
import AdminRoute from './assets/AdminRoutes'

import Dashboard from './user/Dashboard'

import AdminDashboard from './admin/AdminDashboard'
import CreateCategory from './admin/CreateCategory'
import Products from './admin/Products'
import Users from './admin/Users'
import CreateProduct from './admin/CreateProduct'
import UpdateProduct from './admin/UpdateProduct'

function App() {
  return (
    <BrowserRouter>
      <Header />

      <Routes>

       
        <Route path='/' element={<Home />} />
        <Route path='/signup' element={<Signup />} />
        <Route path='/signin' element={<Signin />} />
        <Route path='/cartitems' element={<Cartitems />} />
        <Route path='/forgotpass' element={<Forgotpassword />} />
        <Route path='/search' element={<Search />} />

        
        <Route path='/dashboard' element={<PrivateRoute />}>
          <Route path='' element={<Dashboard />} />
        </Route>

        <Route path='/admin' element={<AdminRoute />}>
          <Route path='' element={<AdminDashboard />} />
          <Route path='createcategory' element={<CreateCategory />} />
          <Route path='createproduct' element={<CreateProduct />} />
          <Route path='products' element={<Products />} />
          <Route path='updateproduct/:slug' element={<UpdateProduct />} />
          <Route path='users' element={<Users />} />
        </Route>

      </Routes>

      <Footer />
    </BrowserRouter>
  )
}

export default App