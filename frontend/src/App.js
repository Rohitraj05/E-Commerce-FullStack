import React, { useEffect, useState } from "react";
import './App.css';
import{BrowserRouter , Routes , Route, useLocation, Router, useNavigate, Navigate} from 'react-router-dom';

import Header from "./Component/header/Header";
import Home from './pages/Home/index'
import About from "./pages/About/index";
import Listing from "./pages/listing";
import Footer from "./Component/footer/Footer";
import NoFound from "./pages/nofound";
import Detailspage from "./pages/Details";
import Cart from "./pages/Cart";
import Login from "./Component/Login";
import categorypage from "./Component/category/categorypage";
import Categorypage from "./Component/category/categorypage";
import Signup from "./Component/SignUp";
import toast, {Toaster} from "react-hot-toast";
import { setUser } from "./features/userSlice";
import { useDispatch, useSelector } from "react-redux";
import Context from "./Context";
import ScrollToTop from "./helpers/scrollToTop";
import ContactPage from "./pages/Contact";
import ForgotPassword from "./pages/Forgetpassword";
import ResetPassword from "./pages/ResetPassword";
import Succes from "./Payment/Succes";
import Cancel from "./Payment/Cancel";
import AboutUs from "./AboutPage";
import TermsOfService from "./TermsofServices";
import Blog from "./Blog";
import SearchProducts from "./Component/SearchProducts";
import OrderTracking from "./pages/OrderTracking";
import ResetPasswordnew from "./pages/ResPassword";
 

// import CancelPayment from "./paymentgateway/CancelPayment";
// import SuccessfulPayment from "./paymentgateway/SuccessfulPayment";






const App= ()=>{
  const user = useSelector(state=>state.user)
  const dispatch = useDispatch();

  const fetchUser = async()=>{
    try {
        const response = await fetch(process.env.REACT_APP_SERVER+"/api/user/get-user-details",{
          method : "GET",
          credentials : 'include'
        });
        const responseData = await response.json();
        console.log(responseData)
        if(responseData.success){
          dispatch(setUser(responseData.data));
        }
        console.log(responseData)
    } catch (error) {  
      console.log(error)
    }

  }
  const removeItem=async(e,productId)=>{
    try {

      const responseData= await fetch(process.env.REACT_APP_SERVER+'/api/cart/remove-item',{
        method:'POST',
        headers:{
            'content-type':'application/json'
        },

        body:JSON.stringify({
          productId
        }),
        credentials : 'include'
      })

       const response=await responseData.json()
       if(response?.success){
        toast.success(response?.message);
        fetchCartItems();
       }else{
        toast.error(response?.message);

       }
       console.log(response)
      

    } catch (error) {
      console.log(error)
      toast.error('something went wrong')
      
    }
  }

  const[cartItems,setCartItems] = useState([]);
  const fetchCartItems = async()=>{

      try {
          const response = await fetch(process.env.REACT_APP_SERVER+"/api/cart/get-cart-items",{credentials:"include"});
          const responseData = await response.json();
          console.log(responseData);
          if(responseData.success){
              setCartItems(responseData.data);
          }
      } catch (error) {
          console.log(error);
      }
  }

  useEffect(()=>{
  },[])
  
  useEffect(()=>{
    fetchUser();
    fetchCartItems();
    console.log(user)
  },[])

  return(
    <>
      <Toaster/>
    <Context.Provider
      value={{
        fetchCartItems,
        cartItems,
        removeItem
      }}
    >
    <BrowserRouter>
    <Header/>
      <ScrollToTop />
    <Routes>
      <Route exact={true} path="/" element={<Home/>}/>
      <Route exact={true} path="/listing" element={<Listing/>}/>
      <Route exact={true} path='/productdetails/:id' element={<Detailspage/>}/>
      <Route exact={true} path='/cart' element={<Cart/>}/>
      <Route exact={true} path='*' element={<NoFound/>}/>
      <Route exact={true} path='/login' element={<Login/>}/>
      <Route exact={true} path='/signup' element={<Signup/>}/>
      <Route exact={true} path='/categories/:id' element={<Categorypage/>}/>
      <Route exact={true} path='/contactpage' element={<ContactPage/>}/>
      <Route exact={true} path='/forgetpassword' element={<ForgotPassword/>}/>
      <Route exact={true} path='/resetpassword' element={<ResetPassword/>}/>
      <Route exact={true} path='/resetpasswordnew' element={<ResetPasswordnew/>}/>
      <Route exact={true} path='/success' element={<Succes/>}/>
      <Route exact={true} path='/cancel' element={<Cancel/>}/>
      <Route exact={true} path='/about-us' element={<AboutUs/>}/>
      <Route exact={true} path='/TermsOfService' element={<TermsOfService/>}/>
      <Route exact={true} path='/blog' element={<Blog/>}/>
      <Route exact={true} path='/search' element={<SearchProducts/>}/>
      <Route exact={true} path='/ordertracking' element={<OrderTracking/>}/>
       
    </Routes>    
    <Footer/>
    </BrowserRouter>
    </Context.Provider>
     
 
    </>
  )
}

export default App;