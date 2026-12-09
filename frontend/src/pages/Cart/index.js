import React, { useContext, useEffect, useState } from 'react';
import { data, Link, useNavigate } from 'react-router-dom';// Use React Router's Link
import './style.css' 
import DeleteOutlineOutlinedIcon from '@mui/icons-material/DeleteOutlineOutlined';
import Rating from '@mui/material/Rating';
import Quantity from '../../Component/quntantityBox';
import { Button } from '@mui/material';
import toast from 'react-hot-toast';
import Context from '../../Context';
import { useSelector } from 'react-redux';
import {loadStripe} from '@stripe/stripe-js'
 
 

const Cart = () => {

  // const[cartItems,setCartItems] = useState([]);
  // const fetchCartItems = async()=>{
  //     try {
  //         const response = await fetch(process.env.REACT_APP_SERVER+"/api/cart/get-cart-items",{credentials:"include"});
  //         const responseData = await response.json();
  //         console.log(responseData);
  //         if(responseData.success){
  //             setCartItems(responseData.data);
  //         }else{
  //             toast.error("Error while fetching cart Items !");
  //         }
  //     } catch (error) {
  //         console.log(error);
  //     }
  // }
  const user = useSelector(state=>state.user)
  const navigate = useNavigate();

  const {fetchCartItems,cartItems,removeItem} = useContext(Context);
    
  const calculateSubtotal = ()=>{
    let totalPrice = 0;
    cartItems.forEach(element => {
        totalPrice += element?.productId?.DiscountPrice * element.quantity
    });
    console.log("total price", totalPrice)
    return totalPrice
  }

  const checkout =  async()=>{
    try {
      const stripePromise = await loadStripe('pk_test_51QpX74GGpQTpERwvNJ1RPLmoUOgbsZdDAHnCzRCB4aZ8FqBMccxJ30mfh89fVt51dPr78LAyq02ZBgJ1rZ2fF00g00865vv76d')
      const res = await fetch(process.env.REACT_APP_SERVER+"/api/order/checkout",{
        method : "POST",
        headers : {
          'content-type' : 'application/json'
        },
        body : JSON.stringify({cartItems}),
        credentials : "include"
      })

      const responseData = await res.json();
      console.log(responseData);
      if(responseData?.id){
        stripePromise.redirectToCheckout({sessionId : responseData.id});
    }
    } catch (error) {
        console.log(error);
    }
  }

  useEffect(()=>{
    if(!user?.user?.name){
      navigate("/login")
      console.log(user)
      toast.error("Please Login First !");
    }
      fetchCartItems();
  },[])
    
  return (

    <>
      <div className="breadcrumbWrapper mb-4">
        <div className="container-fluid">
          <ul className="breadcrumb breadcrumb2 mb-0">
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/shop">Shop</Link>
            </li>
            <li>
              <Link to={'./cart'}>Cart</Link>
            </li>
          </ul>
        </div>
      </div>
      


<section className='CartSection mb-4'>
 <div className='container-fluid'>
   
    <div className='row'>
      <div className='col-md-7'>
      <div className='d-flex align-item-center w-100'>
    <div className='left'>
    <h1 className='hd1'>Your Cart</h1>
    <p>There are <span className='three'>{cartItems.length}</span> products in your cart</p>
    </div>


    <span className='clearcart cursor' style={{marginLeft:'auto'}}><DeleteOutlineOutlinedIcon/> Clear Cart</span>
 </div>




 <div className="cartWrapper mt-4">
  <div className="table-responsive">
    <table className="table">
      <thead>
        <tr>
          <th>Product</th>
          <th>Unit Price</th>
          <th>Quantity</th>
          <th>Subtotal</th>
          <th>Remove</th>
        </tr>
      </thead>


      <tbody>
        {
          cartItems?.map((item,index)=>(
<tr>
          <td> 
            <div className='d-flex align-items-center'>
            <div className='img'>
              <img src={item?.productId?.Image[0]} className='w-100'/>
            </div>

             <div className='info m-4'>
             <Link style={{textDecoration:'none'}} to={`/productdetails/${item?.productId?._id}`}> <h4 className='fs-5'>{item?.productId?.Title}</h4></Link>
             <Rating name="half-rating-read" defaultValue={3.5} precision={0.5} readOnly />
             <span className=''>(4.5)</span>
             </div>

            </div>
          </td>


<td className='' style={{fontWeight:'bold'}}>$ {item?.productId?.DiscountPrice}</td>
<td>
 <Quantity productId={item.productId?._id} quantity={item?.quantity}/>
         
</td>

 <td style={{color:'#3bb77e', fontWeight:'bold', fontSize:'25px'}}><span>${item?.productId?.DiscountPrice*item?.quantity}</span></td>
<td><span className='' onClick={(e)=>{removeItem(e,item?.productId?._id)}}><DeleteOutlineOutlinedIcon /></span></td>
        </tr> 
          ))
        }
        
  
      </tbody>
    </table>
  </div>
</div>

      </div>






      <div className="col-md-5" style={{paddingLeft:'50px'}}>
  <div className="card-3d">
    <div className="card-content">
      {/* Subtotal */}
      <div className="card-item">
        <h5>Subtotal</h5>
        <h5 className="amount">${calculateSubtotal()}</h5>
      </div>

      {/* Shipping */}
      <div className="card-item">
        <h5>Shipping</h5>
        <h5 className="amount">Free</h5>
      </div>

      {/* Estimate for */}
      <div className="card-item">
        <h5>Estimate For</h5>
        <h5 className="highlight">India</h5>
      </div>

      {/* Divider */}
      <div className="divider"></div>

      {/* Total */}
      <div className="card-item">
        <h4>Total</h4>
        <h4 className="total-amount">${calculateSubtotal()}</h4>
      </div>

      {/* Checkout Button */}
      <button className="checkout-btn" onClick={()=>checkout()}>Proceed to Checkout</button>
    </div>
  </div>
</div>




    </div>
  
 </div>

</section>


    </>


  );
};

export default Cart;
