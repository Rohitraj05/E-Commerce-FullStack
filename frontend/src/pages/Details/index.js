import React, { useContext, useEffect, useRef, useState } from 'react';
import Rating from '@mui/material/Rating';
import InnerImageZoom from 'react-inner-image-zoom';
import 'react-inner-image-zoom/lib/InnerImageZoom/styles.css';
import Slider from 'react-slick';
import KeyboardArrowUpOutlinedIcon from '@mui/icons-material/KeyboardArrowUpOutlined';
import KeyboardArrowDownOutlinedIcon from '@mui/icons-material/KeyboardArrowDownOutlined';
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
import { Button } from '@mui/material';
import FavoriteBorderOutlinedIcon from '@mui/icons-material/FavoriteBorderOutlined';
import CompareArrowsIcon from '@mui/icons-material/CompareArrows';
import Rohit from '../../assets/images/Rohit1.jpg'
import Product from '../../Component/Product';
import { Link, useParams } from 'react-router-dom';
import Context from '../../Context';
import toast from 'react-hot-toast';
 
const Detailspage = () => {

  const [activeSize, setActiveSize] = useState(0);
  const [activeImageIndex, setActiveImageIndex] = useState(0); // For active border on images
  const [inputValue, setInputValue] = useState(1);

  const [activeTab , setactivetab]=useState(0)

  const zoomSlider = useRef();
  const params = useParams();
  const [product,setProduct] = useState({});
  const [productByCategory,setProductByCategory] = useState([]);
  const [zoomImage, setZoomImage] = useState('');
  const getproductbyCategory = async(categoryId)=>{
    try {
        const response = await fetch(process.env.REACT_APP_SERVER+'/api/product/get-product-by-category',{
            method : "POST",
            headers:{
                "content-type" : "application/json"
            },
            body : JSON.stringify({
                categoryId : categoryId
            })
        })

        const responseData = await response.json();
        console.log(responseData)
        if(responseData.success){
          setProductByCategory(responseData.data);
        }else{
            alert("Something went wrong !")
        }
    } catch (error) {
        console.log(error)
    }   
}
  const getproductbyid=async()=>{
    try {
      const response = await fetch(process.env.REACT_APP_SERVER+'/api/product/get-product-by-id',{
        method : "POST",
        headers:{
          "content-type" : "application/json"
        },
        body:JSON.stringify({
          id : params.id
        })
      });
      const responseData = await response?.json();
      if(responseData?.success){
        setProduct(responseData?.data);
        console.log(product);
        
        console.log("Products by catefour : " , productByCategory)
      }
      
      console.log(responseData);
    } catch (error) {
      console.log(error)
    }

  }

  useEffect(()=>{
    getproductbyCategory(product?.Category);
  },[product])

  useEffect(()=>{
    setZoomImage('')
    getproductbyid();
  },[params.id])

  const settings = {
    dots: false,
    infinite: false,
    speed: 500,
    slidesToShow: 5,
    slidesToScroll: 1,
    fade: false,
    arrows: true,
  };


  const related = {
    dots: false,
    infinite: false,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    fade: false,
    arrows: true,
  };


  const images = [
    'https://www.jiomart.com/images/product/original/491458259/maggi-2-minute-special-masala-instant-noodles-70-g-product-images-o491458259-p491458259-0-202308051123.jpg?im=Resize=(420,420)',
    'https://www.jiomart.com/images/product/original/491458259/maggi-2-minute-special-masala-instant-noodles-70-g-product-images-o491458259-p491458259-1-202308051123.jpg?im=Resize=(420,420)',
    'https://www.jiomart.com/images/product/original/491458259/maggi-2-minute-special-masala-instant-noodles-70-g-legal-images-o491458259-p491458259-2-202308051123.jpg?im=Resize=(420,420)',
    'https://www.jiomart.com/images/product/original/491458259/maggi-2-minute-special-masala-instant-noodles-70-g-legal-images-o491458259-p491458259-3-202308051123.jpg?im=Resize=(420,420)',
    'https://www.jiomart.com/images/product/original/491458259/maggi-2-minute-special-masala-instant-noodles-70-g-legal-images-o491458259-p491458259-4-202308051123.jpg?im=Resize=(420,420)',
    'https://www.jiomart.com/images/product/original/491458259/maggi-2-minute-special-masala-instant-noodles-70-g-legal-images-o491458259-p491458259-5-202308051123.jpg?im=Resize=(420,420)',
    'https://www.jiomart.com/images/product/original/491458259/maggi-2-minute-special-masala-instant-noodles-70-g-legal-images-o491458259-p491458259-7-202308051123.jpg?im=Resize=(420,420)',
  ];

  const handleImageClick = (index) => {
    setZoomImage(product?.Image[index]);
    setActiveImageIndex(index); 
  };



  const increment = () => {
    setInputValue(inputValue + 1);
  };

  const decrement = () => {
    if (inputValue > 1) {
      setInputValue(inputValue - 1);
    }
  };
  const {fetchCartItems} = useContext(Context);

  const handleAddToCart = async(e,id)=>{
      e.preventDefault();
      e.stopPropagation();
      try {
          console.log(id);
          const response = await fetch(process.env.REACT_APP_SERVER+"/api/cart/add-to-cart",{
              method : "POST",
              headers : {
                  "content-type" : "application/json"
              },
              body : JSON.stringify({productId : id}),
              credentials : 'include'
          });
          const responseData = await response.json();
          console.log(responseData);
          if(responseData.success){
              toast.success(responseData.message);
              fetchCartItems();
          }else{
              toast.error(responseData.message);
          }
      } catch (error) {
          toast.error("Something went wrong !");
          console.log(error)
      }
  }

  return (
    <div className="detailspage mb-5">
      <div className="breadcrumbWrapper mb-4">
        <div className="container-fluid">
          <ul className="breadcrumb breadcrumb2 mb-0">
            <li> <Link to={'/'}>Home</Link></li>
            <li><a href="#">Vegetables & tubers</a></li>
            <li><a href="#">Seeds of Change Organic</a></li>
          </ul>
        </div>
      </div>


      <div className="container detailscontainer pt-3 pb-3">
        <div className="row">
          <div className="col-md-5">
            <div className="productzoom">
              {
                product?.Title && <InnerImageZoom zoomType="hover" zoomScale={2} src={zoomImage} />
              }

              {
                !zoomImage && product?.Title && setZoomImage(product?.Image[0])
              }
            </div>

            <Slider {...settings} className="ZoomSlider cursor" ref={zoomSlider}>
              {product?.Image?.map((image, index) => (
                <div
                  className={`item ${activeImageIndex === index ? 'active-border' : ''}`}
                  key={index}
                  onClick={() => handleImageClick(index)}
                >
                  <img
                    src={image}
                    className="w-100"
                    alt={`Thumbnail ${index + 1}`}
                  />
                </div>
              ))}
            </Slider>
          </div>




          <div className="col-md-7 productinfo">
            {/* <h1>Seeds of Change Organic Quinoa, Brown</h1> */}
            <h1>
              {product?.Title}
            </h1>

            <div className="d-flex align-items-center mb-4">
              <Rating name="half-rating-read" defaultValue={3.5} precision={0.5} readOnly />
              <span className="text-success">(32 reviews)</span>
            </div>

            <div className="priceSec d-flex align-items-center">
              <span className="text-success pricelarge">${product?.DiscountPrice}</span>
              <div className="ml-2 d-flex flex-column">
                <span className="text-primary off">26% Off</span>
                <span className="text-off">${product?.RegularPrice}</span>
              </div>
            </div>

            <p className='fs-4 fw-bold'>{product?.Description  }</p>

            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquam rem officia, corrupti reiciendis minima nisi modi, quasi, odio minus dolore impedit fuga eum eligendi.</p>

            

            <div className="productsize d-flex align-items-center">
              <span className='fontmy'>Size / Weight: </span>
              <ul className="list list-inline">
                {[50, 60, 80, 100].map((size, index) => (
                  <li className="list-inline-item" key={index}>
                    <a
                      className={`tag ${activeSize === index ? 'active' : ''}`}
                      onClick={() => setActiveSize(index)}
                    >
                      {size}g
                    </a>
                  </li>
                ))}
              </ul>
            </div>




            <div className='adddCartSection d-flex align-items-center'>
              <div className='containerSec mr-2'>
                <input type='number' value={inputValue} readOnly />
                <span className='up arrow' onClick={increment}><KeyboardArrowUpOutlinedIcon /></span>
                <span className='down arrow' onClick={decrement}><KeyboardArrowDownOutlinedIcon /></span>
              </div>

              <Button onClick={(e)=>handleAddToCart(e,params.id)} className='mybtn p-3 addtocart' style={{ marginLeft: '10px' }}><ShoppingCartOutlinedIcon /> Add to Cart</Button>
              <Button className='btn-border p-3 addtocart' style={{ marginLeft: '10px' }}><FavoriteBorderOutlinedIcon /></Button>
              <Button className='btn-border p-3 addtocart' style={{ marginLeft: '10px' }}><CompareArrowsIcon /></Button>
            </div>
          </div>
        </div>


        {/* detailspagetab */}


<div className='card mt-5 p-5 detailspagetab'>
         <div className='customTab'>
          <ul className='list list-inline'>
            <li className='list-inline-item'>
              <Button  className={activeTab === 0 ? 'active' : ''} onClick={()=>setactivetab(0)}>Description</Button>
            </li>

            <li className='list-inline-item'>
              <Button  className={activeTab === 1 ? 'active' : ''}  onClick={()=>setactivetab(1)}>Additional info</Button>
            </li>

            <li className='list-inline-item'>
              <Button  className={activeTab === 2 ? 'active' : ''}  onClick={()=>setactivetab(2)}>Reviews (3)</Button>
            </li>
          </ul>


<br/>

   {/* details tabs */}

   {
    activeTab ===0 &&

 <div className='tabcontent'>
  <p>Uninhibited carnally hired played in whimpered dear gorilla koala depending and much yikes off far quetzal goodness and from for grimaced goodness unaccountably and meadowlark near unblushingly crucial scallop tightly neurotic hungrily some and dear furiously this apart.</p>

<p>Spluttered narrowly yikes left moth in yikes bowed this that grizzly much hello on spoon-fed that alas rethought much decently richly and wow against the frequent fluidly at formidable acceptably flapped besides and much circa far over the bucolically hey precarious goldfinch mastodon goodness gnashed a jellyfish and one however because.</p>

<br/>

<h1>Packaging & Delivery</h1>

<p>Less lion goodness that euphemistically robin expeditiously bluebird smugly scratched far while thus cackled sheepishly rigid after due one assenting regarding censorious while occasional or this more crane went more as this less much amid overhung anathematic because much held one exuberantly sheep goodness so where rat wry well concomitantly.</p>

<p>Scallop or far crud plain remarkably far by thus far iguana lewd precociously and and less rattlesnake contrary caustic wow this near alas and next and pled the yikes articulate about as less cackled dalmatian in much less well jeering for the thanks blindly sentimental whimpered less across objectively fanciful grimaced wildly some wow and rose jeepers outgrew lugubrious luridly irrationally attractively dachshund.</p>


<br/>

<h1>Suggested Use</h1>

<p>Less lion goodness that euphemistically robin expeditiously bluebird smugly scratched far while thus cackled sheepishly rigid after due one assenting regarding censorious while occasional or this more crane went more as this less much amid overhung anathematic because much held one exuberantly sheep goodness so where rat wry well concomitantly.</p>



 </div>
}




{/* Additional info */}

{
  activeTab ===1 &&


<div className='tabcontent'>
  <div className='table-responsive'>
    <table className='table table-bordered'>
       
    <tbody>
                                                        <tr class="stand-up">
                                                            <th>Stand Up</th>
                                                            <td>
                                                                <p>35″L x 24″W x 37-45″H(front to back wheel)</p>
                                                            </td>
                                                        </tr>
                                                        <tr class="folded-wo-wheels">
                                                            <th>Folded (w/o wheels)</th>
                                                            <td>
                                                                <p>32.5″L x 18.5″W x 16.5″H</p>
                                                            </td>
                                                        </tr>
                                                        <tr class="folded-w-wheels">
                                                            <th>Folded (w/ wheels)</th>
                                                            <td>
                                                                <p>32.5″L x 24″W x 18.5″H</p>
                                                            </td>
                                                        </tr>
                                                        <tr class="door-pass-through">
                                                            <th>Door Pass Through</th>
                                                            <td>
                                                                <p>24</p>
                                                            </td>
                                                        </tr>
                                                        <tr class="frame">
                                                            <th>Frame</th>
                                                            <td>
                                                                <p>Aluminum</p>
                                                            </td>
                                                        </tr>
                                                        <tr class="weight-wo-wheels">
                                                            <th>Weight (w/o wheels)</th>
                                                            <td>
                                                                <p>20 LBS</p>
                                                            </td>
                                                        </tr>
                                                        <tr class="weight-capacity">
                                                            <th>Weight Capacity</th>
                                                            <td>
                                                                <p>60 LBS</p>
                                                            </td>
                                                        </tr>
                                                        <tr class="width">
                                                            <th>Width</th>
                                                            <td>
                                                                <p>24″</p>
                                                            </td>
                                                        </tr>
                                                        <tr class="handle-height-ground-to-handle">
                                                            <th>Handle height (ground to handle)</th>
                                                            <td>
                                                                <p>37-45″</p>
                                                            </td>
                                                        </tr>
                                                        <tr class="wheels">
                                                            <th>Wheels</th>
                                                            <td>
                                                                <p>12″ air / wide track slick tread</p>
                                                            </td>
                                                        </tr>
                                                        <tr class="seat-back-height">
                                                            <th>Seat back height</th>
                                                            <td>
                                                                <p>21.5″</p>
                                                            </td>
                                                        </tr>
                                                        <tr class="head-room-inside-canopy">
                                                            <th>Head room (inside canopy)</th>
                                                            <td>
                                                                <p>25″</p>
                                                            </td>
                                                        </tr>
                                                        <tr class="pa_color">
                                                            <th>Color</th>
                                                            <td>
                                                                <p>Black, Blue, Red, White</p>
                                                            </td>
                                                        </tr>
                                                        <tr class="pa_size">
                                                            <th>Size</th>
                                                            <td>
                                                                <p>M, S</p>
                                                            </td>
                                                        </tr>
                                                    </tbody>

    </table>
  </div>
</div>

}




{/* reviews page */}
{
  activeTab ===2 &&

<div className='tabcontent'>
  

     <div className='row'>
      <div className='col-md-8'>
      <h3 className='mb-4'>Customer questions & answers</h3>
         
         <div className='card p-3 reviewCard flex-row'>
         <div className='image'>
         <div className='rounded-circle'>
                  <img src={Rohit}/>
                 </div>

<div className='text d-block text-center '> Rohit raj</div>

        </div>


<div className='info p-4'>

  <div className='d-flex align-items-center'>
  <h5 className=''>December 26, 2024 at 23:49 pm</h5>
  <div className=''style={{marginLeft:'300px', marginTop:'-30px'}}>
  <Rating name="half-rating-read" defaultValue={2.5} precision={0.5} readOnly />
  </div>
  
  </div>
  <p> I Rohit raj..... Computer Science Student </p>
</div>



 </div>



         <div className='card p-3 reviewCard flex-row'>
         <div className='image'>
         <div className='rounded-circle'>
                  <img src={Rohit}/>
                 </div>

<div className='text d-block text-center '> Rohit raj</div>

        </div>


<div className='info p-4'>

  <div className='d-flex align-items-center'>
  <h5 className=''>December 26, 2024 at 23:49 pm</h5>
  <div className=''style={{marginLeft:'300px', marginTop:'-30px'}}>
  <Rating name="half-rating-read" defaultValue={2.5} precision={0.5} readOnly />
  </div>
  
  </div>
  
  <p> I Rohit raj..... Computer Science Student </p>
</div>
         </div>



         <div className='card p-3 reviewCard flex-row'>
         <div className='image'>
         <div className='rounded-circle'>
                  <img src={Rohit}/>
                 </div>

<div className='text d-block text-center '> Rohit raj</div>

        </div>


<div className='info p-4'>

  <div className='d-flex align-items-center'>
  <h5 className=''>December 26, 2024 at 23:49 pm</h5>
  <div className=''style={{marginLeft:'300px', marginTop:'-30px'}}>
  <Rating name="half-rating-read" defaultValue={2.5} precision={0.5} readOnly />
  </div>
  
  </div>
  
  <p> I Rohit raj..... Computer Science Student </p>
</div>


         </div>

<form className='review-form' >
  <h4>Add  a reviews</h4><br></br>
  <div className='form-group'>
  <textarea className='form-control' placeholder='Write a review'></textarea><br/>
  </div>

<div className='row'>
  <div className='col-md-6'>
    <div className='form-group'>
      <input type='text' className='form-control'  placeholder='Name'/> <br/>
      
    </div>
  </div>

  <div className='col-md-6'>
    <div className='form-group'>
      <input type='text' className='form-control'  placeholder='Email'/>
      
    </div>
  </div>
</div>



<div className='form-group'>
      <input type='text' className='form-control'  placeholder='WebSite'/>
      
    </div>


    <div className='form-group '>
      <Button className='mybtn'>Submit review</Button>
    </div>

</form>




         </div>




<div className='col-md-4 '>
  <h2>Customer reviews</h2>

  <div className='d-flex align-items-center mt-2'>
  <Rating name="half-rating-read" defaultValue={2.5} precision={4.5} readOnly />
  <strong>4.8 out of 5</strong>
    </div>
  <br/>

<div className='progressBarBox d-flex align-item-center'>
  <span className='m-0'>5 star</span>
<div class="progress" style={{width:'80%', marginLeft:'10px',height:'20px'}}>
  <div class="progress-bar" style={{width:'75%',height:'20px'}}> 80%</div>
</div>
</div>



<div className='progressBarBox d-flex align-item-center'>
  <span className='m-0'>3 star</span>
<div class="progress" style={{width:'70%', marginLeft:'10px',height:'20px'}}>
  <div class="progress-bar" style={{width:'75%',height:'20px'}}> 65%</div>
</div>
</div>


<div className='progressBarBox d-flex align-item-center'>
  <span className='m-0'>2 star</span>
<div class="progress" style={{width:'55%', marginLeft:'10px',height:'20px'}}>
  <div class="progress-bar" style={{width:'55%',height:'20px'}}> 55%</div>
</div>
</div>


<div className='progressBarBox d-flex align-item-center'>
  <span className='m-0'>4 star</span>
<div class="progress" style={{width:'80%', marginLeft:'10px',height:'20px'}}>
  <div class="progress-bar" style={{width:'75%',height:'20px'}}> 75%</div>
</div>
</div>




</div>


     </div>
</div>
}

         </div>
</div>


<div className='relatedProduct mt-5'>
  <h2 className='hd mb-0 mt-0'> Related products</h2><br/>
  
  <Slider {...related} className='ProductSlider'>
    {
      productByCategory?.map((item, index) => (
        <div className="item" key={index}>
          <Link to={"/productDetails/"+item._id}>
          <Product 
            id={item._id} 
            tag="sale" 
            title={item?.Title} 
            description={item?.Description} 
            brand={item?.Brand} 
            discountPrice={item?.DiscountPrice} 
            regularPrice={item?.RegularPrice} 
            rating={item?.Rating} 
            image={item?.Image[0]} 
          />
          </Link>
        </div>
      ))
    }
  </Slider> 
</div>






      </div>

      <style jsx>{`
        .active-border img {
          border: 2px solid #3bb77e;
          border-radius: 5px;
        }
      `}</style>
    </div>
  );
};

export default Detailspage;