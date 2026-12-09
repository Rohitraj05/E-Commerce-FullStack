import React from 'react';
import Slider from "react-slick";
import Button from '@mui/material/Button';
import SendOutlinedIcon from '@mui/icons-material/SendOutlined';
import '../slider/style.css'





const HomeSlider=()=>{

    var settings = {
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
        fade:true,
        arrows:true
      };

    return(
        <>
        <section className='homeSlider'>
            <div className='container-fluid position-relative'>

            <Slider {...settings} className='home_Slider_Main'>
      <div className='item'>
 <img src='https://www.blinkco.io/wp-content/uploads/2022/01/shopping-cart-full-of-food-on-yellow-background-g-2021-09-02-09-26-59-utc-1.jpg' className='w-100 img-fluid' style={{height:"600px"}}/>
 
 <div className='info'>
    <h1 className=''>
        Don't miss amazing<br></br> grocery deals
    </h1>

    <p>Sign up for the daily news Letter</p>

 </div>



 <div className='newsLetterBanner'>
    <SendOutlinedIcon/>

<input type='text' placeholder='Your email address......'/>
<Button className='bg-success'>SUbscribe</Button>

</div>

      </div>


      <div className='item1'>
 <img src='https://t3.ftcdn.net/jpg/02/72/58/94/360_F_272589460_VARl7F6cUpx6RXuV5suqOLX9KoDKoF9A.jpg' className='w-100' style={{height:"600px"}}/>

  
 <div className='info'>
    <h1 className=''>
        Fresh Fruits <br></br> or Vegetables  
    </h1>

    <p>Sign up for the daily news Letter</p>

 </div>


 <div className='newsLetterBanner1'>
 <SendOutlinedIcon/>

<input type='text' placeholder='Your email address......'/>
<Button className='bg-success'>SUbscribe</Button>

</div> 


      </div>



      <div className='item2'>
 <img src='https://thumbs.dreamstime.com/b/shopping-cart-full-food-yellow-background-copy-space-carry-shopping-cart-full-food-products-yellow-background-319927317.jpg' className='w-100 img-fluid' style={{height:"600px"}}/>

 <div className='info'>
    <h1 className=''>
        Fresh Vegetables<br></br> Big discount
    </h1>

    <p>Sign up for the daily news Letter</p>

 </div>


 <div className='newsLetterBanner1'>
 <SendOutlinedIcon/>

<input type='text' placeholder='Your email address......'/>
<Button className='bg-success'>SUbscribe</Button>

</div>


      </div>


      
    </Slider>

{/* <div className='newsLetterBanner'>

<input type='text' placeholder='Your email address......'/>
<Button className='bg-success'>SUbscribe</Button>

</div> */}



{/* <div className='newsLetterBanner1'>

<input type='text' placeholder='Your email address......'/>
<Button className='bg-success'>SUbscribe</Button>

</div> */}


                    
            </div>

        </section>

        </>
    )

}

export default HomeSlider;