import React, { useRef } from "react";
import { Button, Link } from "@mui/material";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
import { MdBrandingWatermark } from "react-icons/md";
import { BiSolidCategory } from "react-icons/bi";
import LinearProgress from '@mui/material/LinearProgress';
import UserAvtarImgComp from "../../Component/UserAvtarimg";
import myimg from '../../assects/images/Myimg.jpg'
import Rating from '@mui/material/Rating';
import { FaReplyAll } from "react-icons/fa";

const ProductDetails = () => {

const productSliderBig=useRef();

const productSliderSmall=useRef();


const gotoSlide=(index)=>{
  productSliderBig.current.slickGoTo(index);
  productSliderSmall.current.slickGoTo(index);
}


  const productSliderOptions = {
    dots: false,
    infinite: false,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows:false
  };

  const productSlidersmlOptions = {
    dots: false,
    infinite: false,
    speed: 500,
    slidesToShow:4,
    slidesToScroll: 1,
    arrows:false
  };

  return (
    <>
      <div className="right-content w-100 ">
        <div className="card res-col">
          <div className="box1">
            <div className="row">
              <div className="col-md-4">
                <h3>Product Views</h3>
              </div>
              <div className="col-md-8 d-flex justify-content-center list1">
                <ul className="">
                  <Link href="/" style={{ textDecoration: "none" }}>
                    <li>Home /</li>
                  </Link>
                  <Link style={{ textDecoration: "none" }}>
                    <li>Product /</li>
                  </Link>
                  <Link style={{ textDecoration: "none" }}>
                    <li>ProductView</li>
                  </Link>
                </ul>
              </div>
            </div>
          </div>
        </div>



        {/* Slider Section */}
        <div className="card productDetailsSection">
          <div className="card">
          <div className="row">
            <div className="col-md-5 pt p-lg-4 pb-3 pr-4">
                <div className="sliderWrapper">
                  <h6 className="mb-4" style={{fontWeight:'bold' ,textAlign:'center'}}>Product Gallery </h6>
                <Slider {...productSliderOptions} ref={productSliderBig} className="sliderBig mb-2">
                <div className="item">
                <img
                    src="https://mironcoder-hotash.netlify.app/images/product/single/01.webp"
                    alt="Product 1"
                    className="w-100 "
                  />
                </div>

                <div className="item">
                <img
                    src="https://mironcoder-hotash.netlify.app/images/product/single/02.webp"
                    alt="Product 1"
                    className="w-100"
                  />
                </div>


                <div className="item">
                <img
                    src="https://mironcoder-hotash.netlify.app/images/product/single/03.webp"
                    alt="Product 1"
                    className="w-100"
                  />
                </div>


                <div className="item">
                <img
                    src="https://mironcoder-hotash.netlify.app/images/product/single/04.webp"
                    alt="Product 1"
                    className="w-100"
                  />
                </div>


                <div className="item">
                <img
                    src="https://mironcoder-hotash.netlify.app/images/product/single/04.webp"
                    alt="Product 1"
                    className="w-100"
                  />
                </div>

                <div className="item">
                  <img
                    src="https://mironcoder-hotash.netlify.app/images/product/single/04.webp"
                    alt="Product 4"
                    className="w-100"
                  />
                </div>


                <div className="item">
                   <img
                    src="https://mironcoder-hotash.netlify.app/images/product/single/01.webp"
                    alt="Product 1"
                    className="w-100"
                  />
                </div>

                <div className="item">
                  <img
                    src="https://mironcoder-hotash.netlify.app/images/product/single/02.webp"
                    alt="Product 1"
                    className="w-100"
                  />
                </div>
                 
              </Slider>


{/* slidersmaller start*/}
              <Slider {...productSlidersmlOptions} ref={productSliderSmall} className="slidersml">
                <div className="item" onClick={()=>gotoSlide(1)}>
                  <img
                    src="https://mironcoder-hotash.netlify.app/images/product/single/01.webp"
                    alt="Product 1"
                    className="w-100 "
                  />
                </div>


                <div className="item" onClick={()=>gotoSlide(2)}>
                  <img
                    src="https://mironcoder-hotash.netlify.app/images/product/single/02.webp"
                    alt="Product 1"
                    className="w-100"
                  />
                </div>


                <div className="item" onClick={()=>gotoSlide(3)}>
                  <img
                    src="https://mironcoder-hotash.netlify.app/images/product/single/03.webp"
                    alt="Product 1"
                    className="w-100"
                  />
                </div>

                <div className="item" onClick={()=>gotoSlide(4)}>
                  <img
                    src="https://mironcoder-hotash.netlify.app/images/product/single/04.webp"
                    alt="Product 1"
                    className="w-100"
                  />
                </div>

                <div className="item" onClick={()=>gotoSlide(5)}>
                  <img
                    src="https://mironcoder-hotash.netlify.app/images/product/single/04.webp"
                    alt="Product 1"
                    className="w-100"
                  />
                </div>


                <div className="item" onClick={()=>gotoSlide(6)}>
                  <img
                    src="https://mironcoder-hotash.netlify.app/images/product/single/03.webp"
                    alt="Product 1"
                    className="w-100"
                  />
                </div>

                <div className="item" onClick={()=>gotoSlide(7)}>
                  <img
                    src="https://mironcoder-hotash.netlify.app/images/product/single/01.webp"
                    alt="Product 1"
                    className="w-100"
                  />
                </div>


                <div className="item" onClick={()=>gotoSlide(8)}>
                  <img
                    src="https://mironcoder-hotash.netlify.app/images/product/single/02.webp"
                    alt="Product 1"
                    className="w-100"
                  />
                </div>
                 
              </Slider>

                </div>
              

              {/* slidersmaller end */}

              
            </div>



            <div className="col-md-7">
            <div className="pt-3 pb-3 p-lg-4 pr-4">

            <h6 className="mb-4" style={{fontWeight:'bold',textAlign:'center'}}>Product Details</h6>

           <h4>Formal suits for men wedding slim fit 3 piece dress business party jacket</h4>

         
           <div className="productinfo mt-3">
            <div className="row mb-2">
                <div className="col-sm-3 d-flex align-items-center">
                    <span className="icon"><MdBrandingWatermark/></span>
                    <span className="name"> Brand</span>
         
                </div>

                <div className="col-sm-9">
             :        <span>Ecstasy</span>
                    </div>

            </div>




            <div className="row">
                <div className="col-sm-3 d-flex align-items-center">
                    <span className="icon"><BiSolidCategory/></span>
                    <span className="name"> Category</span>
         
                </div>

                <div className="col-sm-9">
        :             <span>Man's</span>
                    </div>      
            </div>




            <div className="row">
                <div className="col-sm-3 d-flex align-items-center">
                    <span className="icon"><BiSolidCategory/></span>
                    <span className="name"> Tags</span>
         
                </div>

                <div className="col-sm-9">
        :             <span>
               <ul className="list list-inline tags">
                           <li className="list-inline-item">
                            <span>SUITE</span>
                           </li>

                           <li className="list-inline-item">
                            <span>PARTY</span>
                           </li>

                           <li className="list-inline-item">
                            <span>DRESS</span>
                           </li>


                           <li className="list-inline-item">
                            <span>SMART</span>
                           </li>

                            

                           <li className="list-inline-item">
                            <span>STYLES</span>
                           </li>

                           <li className="list-inline-item">
                            <span>MAN'S</span>
                           </li>
               </ul>
           </span>
                    </div>      
            </div>



            <div className="row">
                <div className="col-sm-3 d-flex align-items-center">
                    <span className="icon"><BiSolidCategory/></span>
                    <span className="name"> Color</span>
         
                </div>

                <div className="col-sm-9">
        :             <span>
        <ul className="list list-inline tags">
                           <li className="list-inline-item">
                            <span>RED</span>
                           </li>

                           <li className="list-inline-item">
                            <span>BLUE</span>
                           </li>

                           <li className="list-inline-item">
                            <span>GREEN</span>
                           </li>


                           <li className="list-inline-item">
                            <span>YELLOW</span>
                           </li>

                            

                           <li className="list-inline-item">
                            <span>PURPLE</span>
                           </li>

                           
               </ul>
        </span>
                    </div>      
            </div>



            <div className="row">
                <div className="col-sm-3 d-flex align-items-center">
                    <span className="icon"><BiSolidCategory/></span>
                    <span className="name"> Size</span>
         
                </div>

                <div className="col-sm-9">
        :             <span>

        <ul className="list list-inline tags">
                           <li className="list-inline-item">
                            <span>SM</span>
                           </li>

                           <li className="list-inline-item">
                            <span>MD</span>
                           </li>

                           <li className="list-inline-item">
                            <span>LG</span>
                           </li>


                           <li className="list-inline-item">
                            <span>XL</span>
                           </li>

                            

                           <li className="list-inline-item">
                            <span>XXL</span>
                           </li>

                          
               </ul>
        </span>
                    </div>      
            </div>




            <div className="row">
                <div className="col-sm-3 d-flex align-items-center">
                    <span className="icon"><BiSolidCategory/></span>
                    <span className="name"> Price</span>
         
                </div>

                <div className="col-sm-9">
        :             <span>$ 37.00</span>
        <span style={{color:"red"}}> <s>$ 42.00</s></span>
                    </div>      
            </div>




            <div className="row">
                <div className="col-sm-3 d-flex align-items-center">
                    <span className="icon"><BiSolidCategory/></span>
                    <span className="name"> Stock</span>
         
                </div>

                <div className="col-sm-9">
        :             <span>(68) piece</span>
                    </div>      
            </div>



            <div className="row">
                <div className="col-sm-3 d-flex align-items-center">
                    <span className="icon"><BiSolidCategory/></span>
                    <span className="name">(0) Review</span>
         
                </div>

                <div className="col-sm-9">
        :             <span>(03) Review</span>
                    </div>      
            </div>




            <div className="row">
                <div className="col-sm-3 d-flex align-items-center">
                    <span className="icon"><BiSolidCategory/></span>
                    <span className="name"> Publiced</span>
         
                </div>

                <div className="col-sm-9">
        :             <span>06/01/2025</span>
                    </div>      
            </div>



           

                    
         


           </div>



            </div>
            </div>
          </div>
          



{/* product description */}

 <div className="p-4">
  
 <h4 className="mt-4 mb-3"> product description </h4>
      <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Molestiae reprehenderit repellendus expedita esse cupiditate quos doloremque rerum, corrupti ab illum est nihil, voluptate ex dignissimos! Sit voluptatem delectus nam, molestiae, repellendus ab sint quo aliquam debitis amet natus doloremque laudantium? Repudiandae, consequuntur, officiis quidem quo deleniti, autem non laudantium sequi error molestiae ducimus accusamus facere velit consectetur vero dolore natus nihil temporibus aspernatur quia consequatur? Consequuntur voluptate deserunt repellat tenetur debitis molestiae doloribus dicta. In rem illum dolorem atque ratione voluptates asperiores maxime doloremque laudantium magni neque ad quae quos quidem, quaerat rerum ducimus blanditiis reiciendis</p>
 <br></br>

<h4  className="mt-4 mb-3 ">Rating Analytics</h4>

<div className="ratingsection">
  <div className="ratingrow d-flex align-items-center">
    <span className="col1">
          5 Star
    </span>

    <div className="col2">
    <div class="progress">
  <div class="progress-bar" style={{width:"70%"}}></div>
</div>
    </div>

    <span className="col3">
 (22)
    </span>


  </div>

  <div className="ratingrow d-flex align-items-center">
    <span className="col1">
          4 Star
    </span>

    <div className="col2">
    <div class="progress">
  <div class="progress-bar" style={{width:"50%"}}></div>
</div>
    </div>

    <span className="col3">
 (06)
    </span>


  </div>




  <div className="ratingrow d-flex align-items-center">
    <span className="col1">
          3 Star
    </span>

    <div className="col2">
    <div class="progress">
  <div class="progress-bar" style={{width:"40%"}}></div>
</div>
    </div>

    <span className="col3">
 (03)
    </span>


  </div>


  <div className="ratingrow d-flex align-items-center">
    <span className="col1">
          2 Star
    </span>

    <div className="col2">
    <div class="progress">
  <div class="progress-bar" style={{width:"30%"}}></div>
</div>
    </div>

    <span className="col3">
 (02)
    </span>


  </div>



  <div className="ratingrow d-flex align-items-center">
    <span className="col1">
          1 Star
    </span>

    <div className="col2">
    <div class="progress">
  <div class="progress-bar" style={{width:"10%"}}></div>
</div>
    </div>

    <span className="col3">
 (01)
    </span>


  </div>

<br></br>



</div>

 </div>
 {/* custmer reviews */}

 <h4  className="mt-4 mb-3" style={{paddingLeft:'40px',fontWeight:"bold"}}> customer_reviews</h4>

<div className="reviewSection">
  <div className="reviewsRow">
    <div className="row">
             <div className="col-sm-7 d-flex">

              <div className="d-flex   flex-column">

          
                           
                          <div className="userinfo d-flex align-items-center mb-3">
  <UserAvtarImgComp img={myimg} lg={true}/>
                             

                               <div className="info" style={{paddingLeft:'10px'}}>
                                <h6>Rohit raj</h6>
                                <span>25 minuts ago</span>

                               </div>
                               </div>
                           
                          <Rating name="read-only" value={4.5} precision={0.5} />
                          </div>
                        
                          </div>
                     

                          <div className="col-md-5 d-flex align-items-center">
             <div className="" style={{ marginLeft:"auto"}}>
                          <Button className="btn-blue btn-lg btn-big"><FaReplyAll/>&nbsp; Reply</Button>
                          </div>
             </div>


                          <p className="mt-3">Lorem ipsum dolor sit amet consectetur adipisicing elit. Omnis quo nostrum dolore fugiat ducimus labore debitis unde autem recusandae? Eius harum tempora quis minima, adipisci natus quod magni omnis quas.</p>
             
          


             </div>
  </div>




  <div className="reviewsRow reply">
    <div className="row">
             <div className="col-sm-7 d-flex">

              <div className="d-flex   flex-column">

          
                           
                          <div className="userinfo d-flex align-items-center mb-3">
  <UserAvtarImgComp img={myimg} lg={true}/>
                             

                               <div className="info" style={{paddingLeft:'10px'}}>
                                <h6>Rohit raj</h6>
                                <span>25 minuts ago</span>

                               </div>
                               </div>
                           
                          <Rating name="read-only" value={4.5} precision={0.5} />
                          </div>
                        
                          </div>
                     

                          <div className="col-md-5 d-flex align-items-center">
             <div className="" style={{ marginLeft:"auto"}}>
                          <Button className="btn-blue btn-lg btn-big"><FaReplyAll/>&nbsp; Reply</Button>
                          </div>
             </div>


                          <p className="mt-3">Lorem ipsum dolor sit amet consectetur adipisicing elit. Omnis quo nostrum dolore fugiat ducimus labore debitis unde autem recusandae? Eius harum tempora quis minima, adipisci natus quod magni omnis quas.</p>
             
          


             </div>
  </div>




  <div className="reviewsRow reply">
    <div className="row">
             <div className="col-sm-7 d-flex">

              <div className="d-flex   flex-column">

          
                           
                          <div className="userinfo d-flex align-items-center mb-3">
  <UserAvtarImgComp img={myimg} lg={true}/>
                             

                               <div className="info" style={{paddingLeft:'10px'}}>
                                <h6>Rohit raj</h6>
                                <span>25 minuts ago</span>

                               </div>
                               </div>
                           
                          <Rating name="read-only" value={4.5} precision={0.5} />
                          </div>
                        
                          </div>
                     

                          <div className="col-md-5 d-flex align-items-center">
             <div className="" style={{ marginLeft:"auto"}}>
                          <Button className="btn-blue btn-lg btn-big"><FaReplyAll/>&nbsp; Reply</Button>
                          </div>
             </div>


                          <p className="mt-3">Lorem ipsum dolor sit amet consectetur adipisicing elit. Omnis quo nostrum dolore fugiat ducimus labore debitis unde autem recusandae? Eius harum tempora quis minima, adipisci natus quod magni omnis quas.</p>
             
          


             </div>
  </div>


  <div className="reviewsRow">
    <div className="row">
             <div className="col-sm-7 d-flex">

              <div className="d-flex   flex-column">

          
                           
                          <div className="userinfo d-flex align-items-center mb-3">
  <UserAvtarImgComp img={myimg} lg={true}/>
                             

                               <div className="info" style={{paddingLeft:'10px'}}>
                                <h6>Rohit raj</h6>
                                <span>25 minuts ago</span>

                               </div>
                               </div>
                           
                          <Rating name="read-only" value={4.5} precision={0.5} />
                          </div>
                        
                          </div>
                     

                          <div className="col-md-5 d-flex align-items-center">
             <div className="" style={{ marginLeft:"auto"}}>
                          <Button className="btn-blue btn-lg btn-big"><FaReplyAll/>&nbsp; Reply</Button>
                          </div>
             </div>


                          <p className="mt-3">Lorem ipsum dolor sit amet consectetur adipisicing elit. Omnis quo nostrum dolore fugiat ducimus labore debitis unde autem recusandae? Eius harum tempora quis minima, adipisci natus quod magni omnis quas.</p>
             
          


             </div>
  </div>


  <br></br>

<h4>Review reply form</h4>

<form className="reviewform">
     <textarea placeholder="Write here..."></textarea>
     <Button className="btn-blue btn-lg w-75 p-3 m-lg-3">Drop Your replies </Button>
</form>



</div>



{/* end review section */}



        </div>
        </div>

                {/* End of Slider Section */}






      </div>
    </>
  );
};

export default ProductDetails;
