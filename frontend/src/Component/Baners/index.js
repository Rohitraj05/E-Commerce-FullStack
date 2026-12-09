import React from 'react';
import banner1 from '../../assets/images/banner-1.png'
import banner2 from '../../assets/images/banner-2.png'
import banner3 from '../../assets/images/banner-3.png'
import './style.css';


const Banner=()=>{
    return(
        <>
         
        <div className='bannerSection'>
            <div className='container-fluid'>
<div className='row'>
    <div className='col'>
      <div className='box'>
        <img src={banner1} className='w-100 transition'/>
      </div>

    </div>


    <div className='col'>
      <div className='box'>
        <img src={banner2} className='w-100 transition'/>
      </div>
      
    </div>
 



    <div className='col'>
      <div className='box'>
        <img src={banner3} className='w-100 transition'/>
      </div>
      
    </div>





</div>

            </div>
        </div>
        </>
    )
}



export default Banner;