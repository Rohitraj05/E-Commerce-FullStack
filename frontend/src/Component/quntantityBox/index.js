import React, { useContext, useState } from 'react'
import KeyboardArrowUpOutlinedIcon from '@mui/icons-material/KeyboardArrowUpOutlined';
import KeyboardArrowDownOutlinedIcon from '@mui/icons-material/KeyboardArrowDownOutlined';
import { Button } from '@mui/material';
import Context from '../../Context';
 

const Quantity = (props) => {

  const {fetchCartItems} = useContext(Context);
  const incrementItem=async()=>{
    try {
      const response= await fetch(process.env.REACT_APP_SERVER+'/api/cart/increase-quantity',{
        method:'PATCH',
        headers:{
         'content-type':'application/json',
         
        },body:JSON.stringify({
          productId:props.productId
        })
        ,
        credentials:'include'
      })


      const responsedata=await response.json();
      if(responsedata.success){
        fetchCartItems();
      }
      console.log(responsedata)     
    } catch (error) {
      console.log(error)
    }
  }

  const decrementItem=async()=>{
    if(props.quantity <= 1 ){
      return;
    } 
      
    try {
      const response= await fetch(process.env.REACT_APP_SERVER+'/api/cart/decrease-quantity',{
        method:'PATCH',
        headers:{
         'content-type':'application/json',
         
        },body:JSON.stringify({
          productId:props.productId
        })
        ,
        credentials:'include'
      })


      const responsedata=await response.json();
      if(responsedata.success){
        fetchCartItems();
      }
      console.log(responsedata)     
    } catch (error) {
      console.log(error)
    }
  }
    

  return (
    <>
      <div className='adddCartSection d-flex align-items-center'>
              <div className='containerSec mr-2'>
                <input type='number' value={props.quantity} readOnly />
                <span className='up arrow' onClick={()=>{incrementItem()}}  ><KeyboardArrowUpOutlinedIcon /></span>
                <span className='down arrow' onClick={()=>decrementItem()} ><KeyboardArrowDownOutlinedIcon /></span>
              </div>

          </div>
    </>
  )
}

export default Quantity
