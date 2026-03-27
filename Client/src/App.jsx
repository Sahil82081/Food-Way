import { Provider } from 'react-redux'
import 'react-toastify/dist/ReactToastify.css';
import { store } from './store/userstore'
import './App.css'
import { AdminLogin, AdminHome ,AdminHotelsInfo,User_Detail } from '../Pages/admin/index'
import { Header, Footer, Shopdetail } from '../components'
import {
  Home, Contact, About, Registration, Login, Logout,
  ShopResgister, Shoplogin, ShopLogout, ShopHome, Shopitemadd, Cart
  , AddresForm, ShopProfile, AddressSelection, OrderSummary, UserOrders, HotelOrders, UserProfile
} from '../Pages/index'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { ToastContainer } from 'react-toastify';
import AdminLogout from '../Pages/admin/AdminLogout';

function App() {

  return (
    <>
      <Provider store={store}>
        <BrowserRouter>
          <Header />
          <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/contact' element={<Contact />} />
            <Route path='/about' element={<About />} />
            <Route path='/login' element={<Login />} />
            <Route path='/register' element={<Registration />} />
            <Route path='/logout' element={<Logout />} />
            <Route path='/user/profile' element={<UserProfile />} />
            <Route path='/cart' element={<Cart />} />
            <Route path='/orders' element={<UserOrders />} />
            <Route path='/shopregistration' element={<ShopResgister />} />
            <Route path='/shoplogin' element={<Shoplogin />} />
            <Route path='/shoplogout' element={<ShopLogout />} />
            <Route path='/shop/:id' element={<Shopdetail />} />
            <Route path='/hotel' element={<ShopHome />} />
            <Route path='/hotel/additem' element={<Shopitemadd />} />
            <Route path='/hotel/profile' element={<ShopProfile />} />
            <Route path='/hotel/orders' element={<HotelOrders />} />
            <Route path='/addressform' element={<AddresForm />} />
            <Route path='/selectaddress' element={<AddressSelection />} />
            <Route path='/ordersummary' element={<OrderSummary />} />
            <Route path='/adminlogin' element={<AdminLogin />} />
            <Route path='/admin/*' element={<AdminHome />} />
            <Route path='/admin/userdetail/:id' element={<User_Detail/>}/>
            <Route path='/admin/logout' element={<AdminLogout/>}/>
          </Routes>
          <Footer />
          <ToastContainer />
        </BrowserRouter>
      </Provider>
    </>

  )
}
export default App
