import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import Product from '../Product';
import Slider from 'react-slick';

const SearchProducts = () => {
    const location = useLocation();
    const products = location.state;
    const sliderSettings = {
        dots: false,
        infinite: true,
        speed: 500,
        slidesToShow: 8,
        slidesToScroll: 1,
        arrows: true,
        autoplay:2000,
        centerMode:true,
    
        responsive: [
          {
            breakpoint: 1024,
            settings: {
              slidesToShow: 3,
            },
          },
          {
            breakpoint: 768,
            settings: {
              slidesToShow: 2,
            },
          },
          {
            breakpoint: 480,
            settings: {
              slidesToShow: 1,
            },
          },
        ],
      };
    return (
        <div>
            {
                products.length <= 0 ? <div className='pt-5 row pb-5 d-flex justify-content-center align-items-center flex-column'>
                    {/* <img className='img-fluid col-3'  src="https://stickerly.pstatic.net/sticker_pack/PpdW9YC0RCq9FyiluHgjXg/EDH1DL/2/e037b9ed-9c32-46d2-b21c-525914938594.png" alt="" /> */}
                    <p className='text-danger pt-5 pb-5'>Currently We are not providing The Searched Products 😒</p>
                </div> : <div className='d-flex gap-5 '>
                    <div className='row'>

                    
                    {
                        products.map((item, index) => (
                            <div key={index} className='col-md-4 col-sm-12 gap-5 mt-5'>
                                <Link to={'/productdetails' + `/${item._id}`} className="item text-decoration-none col-6 ">
                                    <div >
                                        <Product id={item._id} tag="sale" title={item?.Title} description={item?.Description} brand={item?.Brand} discountPrice={item?.DiscountPrice} regularPrice={item?.RegularPrice} rating={item?.Rating} image={item?.Image[0]} />

                                    </div>
                                </Link>
                             </div>
                        ))
                    }
                    </div>
                </div>
            }
        </div>
    )
}

export default SearchProducts
