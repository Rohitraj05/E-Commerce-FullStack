 import React, { createContext, useEffect, useState } from 'react'
 import {BrowserRouter, Route,  Routes, useLocation } from 'react-router-dom'
 import '../src/App.css'
 import '../src/Responsive.css'
 
import 'bootstrap/dist/css/bootstrap.min.css';
import Dashboard from './Pages/Dashboard';
import Header from './Component/Header';
import Sidebar from './Component/Sidebar';
import Login from './Pages/Login';
import Signup from './Pages/Signup';
import ProductDetails from './Pages/productDetails';
import Product from './Pages/products';
import ProductUpload from './Pages/ProductUpload';
import CategoryUpload from './Pages/Categoryupload';
import { Toast } from 'bootstrap';
import  { Toaster } from 'react-hot-toast';

 


 
const Mycontext =createContext();

 
 const App = () => {

  const [isToggleSidebar,setsToggleSidebar]=useState(false);
   const [islogin , setislogin]=useState(true);
    const [isHideSiderbarAndHeader , setisHideSiderbarAndHeader]=useState(false);
    const [thememode , setthememode ]=useState(true);
    const [windowWidth,setwindowWidth]=useState(window.innerWidth);
const [isopenNav,setisopenNav]=useState(false);
    
  
    useEffect (()=>{
      if(thememode===true)
      {
        document.body.classList.remove('dark');
        document.body.classList.add('light');
        localStorage.setItem('thememode','light');
      }else{
        document.body.classList.remove('light');
        document.body.classList.add('dark');
        localStorage.setItem('thememode','dark');
      }
     
    },[thememode]);

   

   useEffect(()=>{

    const handleResize=()=>{
      setwindowWidth(window.innerWidth);
    };
    window.addEventListener('resize',handleResize);
 

    return()=>{
      window.removeEventListener('resize',handleResize)
    };
  },[])

  const openNav=()=>{
      setisopenNav(true);
  }

  const values={
 isToggleSidebar,setsToggleSidebar
 ,islogin,
 setislogin,
 isHideSiderbarAndHeader,
 setisHideSiderbarAndHeader,
 thememode,
 setthememode,
 windowWidth,openNav,isopenNav,setisopenNav

  }


//   useEffect(()=>
//   {
// alert(isToggleSidebar)
//   },[isToggleSidebar  ]
// )



   return (
     <>
        <Toaster />
         <BrowserRouter>
         <Mycontext.Provider value={values}>
          {
            isHideSiderbarAndHeader !== true &&
            <Header/> 
          }

        

 <div className='main d-flex'>

  {
    isHideSiderbarAndHeader !==true &&
    <>
    <div className={`sidebarOverlay  d-none ${isopenNav===true && 'show'}`} onClick={()=>setisopenNav(false)}></div>
     <div className={`sidebarWrapper ${isToggleSidebar===true ? 'toggle' : ''} ${isopenNav===true ? 'open' : ''}`}>
    <Sidebar/>
  </div>
    </>
  }
  

<div className={`content ${isHideSiderbarAndHeader===true && 'full'}  ${isToggleSidebar===true ? 'toggle' : ''}`}>
<Routes>
         
         <Route path={'/'} exact={true} element={<Dashboard/>}></Route>
         <Route path={'/dashboard'} exact={true} element={<Dashboard/>}></Route>
         <Route path={'/login'} exact={true} element={<Login/>}></Route>
         <Route path={'/signUp'} exact={true} element={<Signup/>}></Route>
         <Route path={'/products'} exact={true} element={<Product/>}></Route>

         <Route path={'/productsDetails'} exact={true} element={<ProductDetails/>}></Route>
         <Route path={'/product/upload'} exact={true} element={ <ProductUpload/>  }></Route>


         <Route path={'/category/upload'} exact={true} element={<CategoryUpload/>}></Route>
      

         </Routes>

</div>

</div> 

         
         
</Mycontext.Provider>
         </BrowserRouter>
              
     </>
   )
 }
 
 export default App
 export {Mycontext}
 