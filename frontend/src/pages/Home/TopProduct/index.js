import React from 'react'
import './style.css';
import img1 from '../../../assets/images/thumbnail-1.jpg';
import img2 from '../../../assets/images/thumbnail-2.jpg';
import img3 from '../../../assets/images/thumbnail-3.jpg';
import img4 from '../../../assets/images/thumbnail-4.jpg';
import img5 from '../../../assets/images/thumbnail-5.jpg';
import img6 from '../../../assets/images/thumbnail-6.jpg';
import img7 from '../../../assets/images/thumbnail-7.jpg';
import {Link} from 'react-router-dom';
import Rating from '@mui/material/Rating';

 

  const TopProduct = (props) => {
    
  return (
    <>
             <div className='topSelling_box'>
                <h3>{props.title}</h3>


<div className='items d-flex align-items-center'>
    
<div className='img'>
    <Link>
    <img src={img1} className='w-100'/>
    </Link>

</div>

  {/* 1st boxx */}

<div className='info px-3'>
<Link to=''><h4>Nestle Original Coffee-Mate<br/> Coffee Creamer</h4></Link>

<Rating name="half-rating-read" defaultValue={3.5} precision={0.5} readOnly />

<div className="d-flex align-items-center">
            <span className="price">$28.58</span> <span className="oldprice">$12.8</span>
        </div>


</div>


</div>



{/* 2nd boxx */}


<div className='items d-flex align-items-center'>
    
<div className='img'>
    <Link>
    <img src={img4} className='w-100'/>
    </Link>

</div>


<div className='info px-3'>
<Link to=''><h4>Nestle Original Coffee-Mate<br/> Coffee Creamer</h4></Link>

<Rating name="half-rating-read" defaultValue={3.5} precision={0.5} readOnly />

<div className="d-flex align-items-center">
            <span className="price">$28.58</span> <span className="oldprice">$12.8</span>
        </div>


</div>


</div>



{/* 3rd boxx */}

<div className='items d-flex align-items-center'>
    
<div className='img'>
    <Link>
    <img src={img3} className='w-100'/>
    </Link>

</div>


<div className='info px-3'>
<Link to=''><h4>Nestle Original Coffee-Mate<br/> Coffee Creamer</h4></Link>

<Rating name="half-rating-read" defaultValue={3.5} precision={0.5} readOnly />

<div className="d-flex align-items-center">
            <span className="price">$28.58</span> <span className="oldprice">$12.8</span>
        </div>


</div>


</div>






                </div>  
    </>
  )
}


export default TopProduct;