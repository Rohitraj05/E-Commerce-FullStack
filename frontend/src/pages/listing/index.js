import React, { useState } from 'react'

import './style.css'
import { Link } from 'react-router-dom'
import Sidebar from '../../Component/sidebar'
import Product from '../../Component/Product'
import { Button } from '@mui/material'
import GridViewOutlinedIcon from '@mui/icons-material/GridViewOutlined';
import ArrowDropDownOutlinedIcon from '@mui/icons-material/ArrowDropDownOutlined';
import { useEffect } from 'react'




const Listing = () => {

  const [isopenDropDown, setisopenDropDown] = useState(false);
  const [isopenDropDown2, setisopenDropDown2] = useState(false);




  return (

    <>
      <section className='listingpage'>
        <div className='container-fluid'>
          <div className='breadcumb flex-column'>
            <h1>Snacks</h1>
            <ul className='list list-inline mb-0'>
              <li className='list-inline-item'>
                <Link to={""}>Home</Link>
              </li>

              <li className='list-inline-item'>
                <Link to={""}>Shop</Link>
              </li>

              <li className='list-inline-item'>
                <Link to={""}>Snack</Link>
              </li>
            </ul>
          </div>



          {/* 
sidebar */}

          <div className='listingdata'>
            <div className='row'>
              <div className='col-md-3 sidebarwrapper'>
                <Sidebar />
              </div>


              <div className='col-md-9 right-content homeproducts'>

                <div className='topStrip d-flex align-items-center'>
                  <p className='mb-0'>We found <span className='text-success'>29</span> items for you!</p>

                  <div className='d-flex align-items-center' style={{ marginLeft: 'auto' }}>

                    <div className='tab_ position-relative'>
                      <Button className='btn_' onClick={() => setisopenDropDown(!isopenDropDown)}><GridViewOutlinedIcon/> Show:50 <ArrowDropDownOutlinedIcon/></Button>

                      {
                        isopenDropDown !== false &&


                        <ul className="dropdownmenu">
                          <li><Button className='align-items-center' onClick={() => setisopenDropDown(!isopenDropDown)}>50</Button></li>
                          <li><Button className='align-items-center' onClick={() => setisopenDropDown(!isopenDropDown)}>100</Button></li>
                          <li><Button className='align-items-center' onClick={() => setisopenDropDown(!isopenDropDown)}>150</Button></li>
                          <li><Button className='align-items-center' onClick={() => setisopenDropDown(!isopenDropDown)}>200</Button></li>
                          <li><Button className='align-items-center' onClick={() => setisopenDropDown(!isopenDropDown)}>250</Button></li>
                          <li><Button className='align-items-center' onClick={() => setisopenDropDown(!isopenDropDown)}>All</Button></li>

                        </ul>
                      }

                    </div>



                    <div className='tab_ position-relative' style={{ marginLeft: '5px' }}>
                      <Button className='btn_
                      ' onClick={() => setisopenDropDown2(!isopenDropDown2)}><GridViewOutlinedIcon/>Short by :Feat.. <ArrowDropDownOutlinedIcon/> </Button>


                      {
                        isopenDropDown2 !== false &&
                        <ul className="dropdownmenu">
                                                    <li><Button className='align-items-center'>Account</Button></li>
                      <li><Button className='align-items-center' onClick={() => setisopenDropDown2(!isopenDropDown2)}>Feature</Button></li>
                      <li><Button className='align-items-center' onClick={() => setisopenDropDown2(!isopenDropDown2)}>price :Low to High</Button></li>
                      <li><Button className='align-items-center' onClick={() => setisopenDropDown2(!isopenDropDown2)}>price:High to Low</Button></li>
                      <li><Button className='align-items-center' onClick={() => setisopenDropDown2(!isopenDropDown2)}>Release Date</Button></li>
                      <li><Button className='align-items-center' onClick={() => setisopenDropDown2(!isopenDropDown2)}>Avg : Rating</Button></li>


                                                </ul>
                      }
                  </div>


                </div>
              </div>

              {/* card */}


              <div className='productRow d-flex'>

                <div className='item' style={{ width: '270px' }}>
                <Product tag="best"/>

                </div>

                <div className='item' style={{ width: '270px' }}>
                  <Product tag='sale'/>

                </div>

                <div className='item' style={{ width: '280px' }}>
                <Product tag="new"/>

                </div>

                <div className='item' style={{ width: '280px' }}>
                <Product tag="hot"/>
                </div>
              </div>

              <div className='col-md-9 right-content homeproducts' >
                <div className='productRow d-flex'  >

                  <div className='item' style={{ width: '270px' }}>
                  <Product tag="new"/>

                  </div>

                  <div className='item' style={{ width: '270px' }}>
                  <Product tag="hot"/>

                  </div>

                  <div className='item' style={{ width: '280px' }}>
                  <Product tag="sale"/>

                  </div>

                  <div className='item' style={{ width: '280px' }}>
                  <Product tag="best"/>

                  </div>
                </div>


                <div className='col-md-9 right-content homeproducts' >
                  <div className='productRow d-flex'  >

                    <div className='item' style={{ width: '270px' }}>
                      <Product tag='new' />

                    </div>

                    <div className='item' style={{ width: '270px' }}>
                    <Product tag="best"/>

                    </div>

                    <div className='item' style={{ width: '280px' }}>
                    <Product tag="hot"/>

                    </div>

                    <div className='item' style={{ width: '280px' }}>
                    <Product tag="hot"/>

                    </div>
                  </div>








                </div>





              </div>






            </div>






          </div>
        </div>





      </div>
    </section >


    
    </>
  )
}


export default Listing