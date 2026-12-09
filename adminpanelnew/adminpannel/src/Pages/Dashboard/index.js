import React, { useContext, useEffect } from 'react'
import DashboardBox from './Components/dashboardBox'
import { PiUserSwitchDuotone } from "react-icons/pi";
import { FaShoppingCart } from "react-icons/fa";
import { FaShoppingBag } from "react-icons/fa";
import { MdOutlineStarPurple500 } from "react-icons/md";
import { MdStackedLineChart } from "react-icons/md";
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import { GiBackwardTime } from "react-icons/gi";
import { HiDotsVertical } from "react-icons/hi"; 
import Button from '@mui/material/Button';
import { Chart } from "react-google-charts";
import { MdOutlineStar } from "react-icons/md";
import { Link } from '@mui/material';
 

import InputLabel from '@mui/material/InputLabel';
 
import FormHelperText from '@mui/material/FormHelperText';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';
import { IoEyeSharp } from "react-icons/io5";
import { FaPen } from "react-icons/fa";
import { RiDeleteBin2Fill } from "react-icons/ri";
import Pagination from '@mui/material/Pagination';
import { Mycontext } from '../../App';
// import { Link } from '@mui/material';


const Dashboard = () => {

  
    const [showBy, setshowBy] = React.useState('');
    const [showBysetcatBy, setCatBy] = React.useState('');
    const [showBysetBrandBy, setBrandBy] = React.useState('');
    const [showBysetsearchBy, setsearchBy] = React.useState('');

  
    // const handleChange = (event) => {
    //   setshowBy(event.target.value);
    // }
  



   const data = [
    ["Year", "Sales", "Expenses"],
    ["2013", 1000, 400],
    ["2014", 1170, 460],
    ["2015", 660, 1120],
    ["2016", 1030, 540],
  ];


  
 const options = {
  // title: "Company Performance",
  // hAxis: { title: "Year", titleTextStyle: { color: "#333" } },
  // vAxis: { minValue: 0 },
  // chartArea: { width: "50%", height: "70%" },
  'backgroundColor':'transparent',


};


  const ITEM_HEIGHT = 48;

  const context=useContext(Mycontext);

  useEffect(()=>{
    context.setisHideSiderbarAndHeader(false);
    window.scroll(0,0);
  },[]);
  
    const [anchorEl, setAnchorEl] = React.useState(null);
    const open = Boolean(anchorEl);
    const handleClick = (event) => {
      setAnchorEl(event.currentTarget);
    };
    const handleClose = () => {
      setAnchorEl(null);
    };
  


  return (
    <>
         <div className='right-content w-100'>

          {/* heading box  */}

         <div className="  ">
                  <div className="card">
                      <div className="box1">
                          <div className="row">
                              <div className="col-md-4">
                 <h3>Ecommerce</h3>
                              </div>
 
                              <div className="col-md-8 d-flex justify-content-center list1">
                                  <ul className="">
                                    
                                    <Link href="/" style={{textDecoration:'none'}}> <li>Home/</li></Link>
                                    
                                    <Link href="/products" style={{textDecoration:'none'}}> <li>Product/</li></Link>
                                   
                                   <Link style={{textDecoration:'none'}}>  <li>productlist</li></Link>
                                  </ul>
                              </div>
                              </div>
                      </div>
                  </div>
                  </div>

          {/* box all */}
         
         <div className='row dashboardBoxWrapperRow'>
                
                {/* headline box  */}
 

            


          <div className='col-md-8'>

          <div className='dashboardBoxWrapper d-flex'>
            <DashboardBox color={["#1da256","#48d483"]} icon={<PiUserSwitchDuotone/>} grow={true}/>

            <DashboardBox color={["#c012e2","#eb64fe"]} icon={<FaShoppingCart/>}/>
            <DashboardBox color={["#2c78e5","#60aff5"]} icon={<FaShoppingBag/>}/>
            <DashboardBox color={["#e1950e","#f3cd29"]} icon={<MdOutlineStarPurple500/>}/>

           
</div>
          </div>





<div className='col-md-4 p-0 toppart2'>
  <div className='box graphBox'>
  <div className='d-flex align-items-center w-100 bottomEle'>
          <h6 className='text-white mb-0 mt-0'>  Total Sales</h6>


          <div className='' style={{ marginLeft: 'auto' }}>

            <Button className='toggkeIcon' onClick={handleClick} style={{ marginLeft: 'auto' }}><HiDotsVertical /> </Button>

            <Menu
              id="long-menu"
              MenuListProps={{
                'aria-labelledby': 'long-button',
              }}
              anchorEl={anchorEl}
              open={open}
              onClose={handleClose}
              slotProps={{
                paper: {
                  style: {
                    maxHeight: ITEM_HEIGHT * 4.5,
                    width: '20ch',
                  },
                },
              }}
            >

              <MenuItem onClick=
                {handleClose}>
               <GiBackwardTime/> Last Day
              </MenuItem>

              <MenuItem onClick=
                {handleClose}>
               <GiBackwardTime/> Last Week
              </MenuItem>


              <MenuItem onClick=
                {handleClose}>
               <GiBackwardTime/> Last Months
              </MenuItem>


              <MenuItem onClick=
                {handleClose}>
               <GiBackwardTime/> Last year
              </MenuItem>

            </Menu>


          </div>


        </div>


<h3 className='text-white font-weight'>$ 3,787,681.00</h3>
<p className=''>$3,578.90</p>

<Chart
      chartType="AreaChart"
      width="90%"
      height="200px"
      data={data}
      options={options}
    />




  </div>
   </div>


         </div>

  





  {/* card  product */}

         <div className='card shadow border-0 p-3 mt-4'>
          <h3 className='hd'>Best Selling products </h3>

          <div className='row cardfilter mt-3'>
 
 {/* showby */}

            <div className='col-md-3'>
              <h4>Show by</h4>

              <FormControl sx={{ m: 1, minWidth: 120 }} size="small"> 
         <Select
          value={showBy}
           labelId="demo-select-small-label"
        id="demo-select-small"

          displayEmpty

          onChange={(e)=>setshowBy(e.target.value)}
          className='w-100'
          
          // onChange={handleChange}
        
        >
           <MenuItem value="">
            <em>18 row</em>
          </MenuItem>
           
          <MenuItem value={10}>12 row</MenuItem>
          <MenuItem value={20}>36 row</MenuItem>
          <MenuItem value={30}>24 row</MenuItem>
        </Select>
       </FormControl>

    


            </div>


{/* Category by */}

            <div className='col-md-3'>
              <h4>Category by</h4>


              <FormControl sx={{ m: 1, minWidth: 120 }} size="small"> 
              <Select
         
           
          value={showBysetcatBy}
           labelId="demo-select-small-label"
        id="demo-select-small"
          displayEmpty

          onChange={(e)=>setCatBy(e.target.value)}
          className='w-100'
          
          // onChange={handleChange}
        
        >
         <MenuItem value="">
            <em>Women</em>
          </MenuItem>
           
          <MenuItem value={20}>Kids</MenuItem>
          <MenuItem value={30}>Mens</MenuItem>
          <MenuItem value={30}>Accesories</MenuItem>
        </Select>
        </FormControl>


            </div>


{/* brandby */}


            <div className='col-md-3'>
              <h4>Brand by</h4>


              <FormControl sx={{ m: 1, minWidth: 120 }} size="small"> 
              <Select
         
           
          value={showBysetBrandBy}
           labelId="demo-select-small-label"
        id="demo-select-small"
          displayEmpty

          onChange={(e)=>setBrandBy(e.target.value)}
          className='w-100'
          
          // onChange={handleChange}
        
        >
          <MenuItem value="">
            <em> ecstasy</em>
          </MenuItem>
          <MenuItem value={10}>freeland</MenuItem>
          <MenuItem value={20}>Rongdhonu</MenuItem>
         
        </Select>
</FormControl>

            </div>


{/* search by */}

<div className='col-md-3'>
              <h4>Search by</h4>


              <FormControl sx={{ m: 1, minWidth: 120 }} size="small"> 
              <Select
         
           
          value={showBysetBrandBy}
           labelId="demo-select-small-label"
        id="demo-select-small"
          displayEmpty

          onChange={(e)=>setBrandBy(e.target.value)}
          className='w-100'
          
          // onChange={handleChange}
        
        >
          <MenuItem value="">
            <em> ecstasy</em>
          </MenuItem>
          <MenuItem value={10}>freeland</MenuItem>
          <MenuItem value={20}>Rongdhonu</MenuItem>
         
        </Select>
</FormControl>

            </div>


          </div>


 
 {/* table */}

    <div className='table-responsive mt-3  '>
      <table className='table table-bordered v-align'>
   <thead className='thead-dark'>
    <tr>
      <th>UID</th>
      <th className='' >PRODUCT</th>
      <th>CAREGORY</th>
      <th>BRAND</th>
      <th>PRICE</th>
      <th>STOCK</th>
      <th>RATING</th>
      <th>ORDER</th>
      <th>SALES</th>
      <th>ACTION</th>

    </tr>
   </thead>


<tbody>
  <tr>
    <td>#1</td>
    <td>

      <div className='d-flex productBox align-items-center'>
        <div className='imgWrapper'>
          <div className='img'>
            <img src='https://mironcoder-hotash.netlify.app/images/product/01.webp' className='w-100'/>
          </div>
        </div>
     <div className='info'>
     <h6>Tops and skirt set for Female....</h6>
       <p>Women's exclusive summer Tops and skirt set for Female Tops and skirt set

</p>
     </div>
      </div>
      </td>

    <td>womans</td>
    <td> richman</td>
    <td>
      <div className= ''style={{width:'70px'}}>
      <del className='old'> $21.00</del>
      <span className='new text-danger'> $19.00</span>
      </div>
   
    </td>

    <td>30</td>
    <td>

      <div className='rating d-flex align-items-center'>
      <MdOutlineStar/>
      <h5>4.9</h5>
      <p className='pt-3 p-1' style={{fontSize:'13px' ,opacity:'0.8'}}>(16)</p>
      </div>
   
      
 </td>
    <td>380</td>
    <td>$38k</td>
    <td>

      <div className='actions d-flex align-items-center'>

 <a href='/product/productdetails'>
 <Button className='secondary' color='secondary'><IoEyeSharp/></Button>
 </a>


        <Button className='success' color='success'><FaPen/></Button>
        <Button className='error' color='error'><RiDeleteBin2Fill/></Button>
      </div>

    </td>
  </tr>



  <tr>
    <td>#1</td>
    <td>

      <div className='d-flex productBox align-items-center'>
        <div className='imgWrapper'>
          <div className='img'>
            <img src='https://mironcoder-hotash.netlify.app/images/product/01.webp' className='w-100'/>
          </div>
        </div>
     <div className='info'>
     <h6>Tops and skirt set for Female....</h6>
       <p>Women's exclusive summer Tops and skirt set for Female Tops and skirt set

</p>
     </div>
      </div>
      </td>

    <td>womans</td>
    <td> richman</td>
    <td>
      <div className= ''style={{width:'70px'}}>
      <del className='old'> $21.00</del>
      <span className='new text-danger'> $19.00</span>
      </div>
   
    </td>

    <td>30</td>
    <td>

      <div className='rating d-flex align-items-center'>
      <MdOutlineStar/>
      <h5>4.9</h5>
      <p className='pt-3 p-1' style={{fontSize:'13px' ,opacity:'0.8'}}>(16)</p>
      </div>
   
      
 </td>
    <td>380</td>
    <td>$38k</td>
    <td>
      <div className='actions d-flex align-items-center'>
        <Button className='secondary' color='secondary'><IoEyeSharp/></Button>
        <Button className='success' color='success'><FaPen/></Button>
        <Button className='error' color='error'><RiDeleteBin2Fill/></Button>
      </div>
    </td>
  </tr>




  <tr>
    <td>#1</td>
    <td>

      <div className='d-flex productBox align-items-center'>
        <div className='imgWrapper'>
          <div className='img'>
            <img src='https://mironcoder-hotash.netlify.app/images/product/01.webp' className='w-100'/>
          </div>
        </div>
     <div className='info'>
     <h6>Tops and skirt set for Female....</h6>
       <p>Women's exclusive summer Tops and skirt set for Female Tops and skirt set

</p>
     </div>
      </div>
      </td>

    <td>womans</td>
    <td> richman</td>
    <td>
      <div className= ''style={{width:'70px'}}>
      <del className='old'> $21.00</del>
      <span className='new text-danger'> $19.00</span>
      </div>
   
    </td>

    <td>30</td>
    <td>

      <div className='rating d-flex align-items-center'>
      <MdOutlineStar/>
      <h5>4.9</h5>
      <p className='pt-3 p-1' style={{fontSize:'13px' ,opacity:'0.8'}}>(16)</p>
      </div>
   
      
 </td>
    <td>380</td>
    <td>$38k</td>
    <td>
      <div className='actions d-flex align-items-center'>
        <Button className='secondary' color='secondary'><IoEyeSharp/></Button>
        <Button className='success' color='success'><FaPen/></Button>
        <Button className='error' color='error'><RiDeleteBin2Fill/></Button>
      </div>
    </td>
  </tr>





  <tr>
    <td>#1</td>
    <td>

      <div className='d-flex productBox align-items-center'>
        <div className='imgWrapper'>
          <div className='img'>
            <img src='https://mironcoder-hotash.netlify.app/images/product/01.webp' className='w-100'/>
          </div>
        </div>
     <div className='info'>
     <h6>Tops and skirt set for Female....</h6>
       <p>Women's exclusive summer Tops and skirt set for Female Tops and skirt set

</p>
     </div>
      </div>
      </td>

    <td>womans</td>
    <td> richman</td>
    <td>
      <div className= ''style={{width:'70px'}}>
      <del className='old'> $21.00</del>
      <span className='new text-danger'> $19.00</span>
      </div>
   
    </td>

    <td>30</td>
    <td>

      <div className='rating d-flex align-items-center'>
      <MdOutlineStar/>
      <h5>4.9</h5>
      <p className='pt-3 p-1' style={{fontSize:'13px' ,opacity:'0.8'}}>(16)</p>
      </div>
   
      
 </td>
    <td>380</td>
    <td>$38k</td>
    <td>
      <div className='actions d-flex align-items-center'>
        <Button className='secondary' color='secondary'><IoEyeSharp/></Button>
        <Button className='success' color='success'><FaPen/></Button>
        <Button className='error' color='error'><RiDeleteBin2Fill/></Button>
      </div>
    </td>
  </tr>





  <tr>
    <td>#1</td>
    <td>

      <div className='d-flex productBox align-items-center'>
        <div className='imgWrapper'>
          <div className='img'>
            <img src='https://mironcoder-hotash.netlify.app/images/product/01.webp' className='w-100'/>
          </div>
        </div>
     <div className='info'>
     <h6>Tops and skirt set for Female....</h6>
       <p>Women's exclusive summer Tops and skirt set for Female Tops and skirt set

</p>
     </div>
      </div>
      </td>

    <td>womans</td>
    <td> richman</td>
    <td>
      <div className= ''style={{width:'70px'}}>
      <del className='old'> $21.00</del>
      <span className='new text-danger'> $19.00</span>
      </div>
   
    </td>

    <td>30</td>
    <td>

      <div className='rating d-flex align-items-center'>
      <MdOutlineStar/>
      <h5>4.9</h5>
      <p className='pt-3 p-1' style={{fontSize:'13px' ,opacity:'0.8'}}>(16)</p>
      </div>
   
      
 </td>
    <td>380</td>
    <td>$38k</td>
    <td>
      <div className='actions d-flex align-items-center'>
        <Button className='secondary' color='secondary'><IoEyeSharp/></Button>
        <Button className='success' color='success'><FaPen/></Button>
        <Button className='error' color='error'><RiDeleteBin2Fill/></Button>
      </div>
    </td>
  </tr>




  <tr>
    <td>#1</td>
    <td>

      <div className='d-flex productBox align-items-center'>
        <div className='imgWrapper'>
          <div className='img'>
            <img src='https://mironcoder-hotash.netlify.app/images/product/01.webp' className='w-100'/>
          </div>
        </div>
     <div className='info'>
     <h6>Tops and skirt set for Female....</h6>
       <p>Women's exclusive summer Tops and skirt set for Female Tops and skirt set

</p>
     </div>
      </div>
      </td>

    <td>womans</td>
    <td> richman</td>
    <td>
      <div className= ''style={{width:'70px'}}>
      <del className='old'> $21.00</del>
      <span className='new text-danger'> $19.00</span>
      </div>
   
    </td>

    <td>30</td>
    <td>

      <div className='rating d-flex align-items-center'>
      <MdOutlineStar/>
      <h5>4.9</h5>
      <p className='pt-3 p-1' style={{fontSize:'13px' ,opacity:'0.8'}}>(16)</p>
      </div>
   
      
 </td>
    <td>380</td>
    <td>$38k</td>
    <td>
      <div className='actions d-flex align-items-center'>
        <Button className='secondary' color='secondary'><IoEyeSharp/></Button>
        <Button className='success' color='success'><FaPen/></Button>
        <Button className='error' color='error'><RiDeleteBin2Fill/></Button>
      </div>
    </td>
  </tr>




  <tr>
    <td>#1</td>
    <td>

      <div className='d-flex productBox align-items-center'>
        <div className='imgWrapper'>
          <div className='img'>
            <img src='https://mironcoder-hotash.netlify.app/images/product/01.webp' className='w-100'/>
          </div>
        </div>
     <div className='info'>
     <h6>Tops and skirt set for Female....</h6>
       <p>Women's exclusive summer Tops and skirt set for Female Tops and skirt set

</p>
     </div>
      </div>
      </td>

    <td>womans</td>
    <td> richman</td>
    <td>
      <div className= ''style={{width:'70px'}}>
      <del className='old'> $21.00</del>
      <span className='new text-danger'> $19.00</span>
      </div>
   
    </td>

    <td>30</td>
    <td>

      <div className='rating d-flex align-items-center'>
      <MdOutlineStar/>
      <h5>4.9</h5>
      <p className='pt-3 p-1' style={{fontSize:'13px' ,opacity:'0.8'}}>(16)</p>
      </div>
   
      
 </td>
    <td>380</td>
    <td>$38k</td>
    <td>
      <div className='actions d-flex align-items-center'>
        <Button className='secondary' color='secondary'><IoEyeSharp/></Button>
        <Button className='success' color='success'><FaPen/></Button>
        <Button className='error' color='error'><RiDeleteBin2Fill/></Button>
      </div>
    </td>
  </tr>




  <tr>
    <td>#1</td>
    <td>

      <div className='d-flex productBox align-items-center'>
        <div className='imgWrapper'>
          <div className='img'>
            <img src='https://mironcoder-hotash.netlify.app/images/product/01.webp' className='w-100'/>
          </div>
        </div>
     <div className='info'>
     <h6>Tops and skirt set for Female....</h6>
       <p>Women's exclusive summer Tops and skirt set for Female Tops and skirt set

</p>
     </div>
      </div>
      </td>

    <td>womans</td>
    <td> richman</td>
    <td>
      <div className= ''style={{width:'70px'}}>
      <del className='old'> $21.00</del>
      <span className='new text-danger'> $19.00</span>
      </div>
   
    </td>

    <td>30</td>
    <td>

      <div className='rating d-flex align-items-center'>
      <MdOutlineStar/>
      <h5>4.9</h5>
      <p className='pt-3 p-1' style={{fontSize:'13px' ,opacity:'0.8'}}>(16)</p>
      </div>
   
      
 </td>
    <td>380</td>
    <td>$38k</td>
    <td>
      <div className='actions d-flex align-items-center'>
        <Button className='secondary' color='secondary'><IoEyeSharp/></Button>
        <Button className='success' color='success'><FaPen/></Button>
        <Button className='error' color='error'><RiDeleteBin2Fill/></Button>
      </div>
    </td>
  </tr>


  <tr>
    <td>#1</td>
    <td>

      <div className='d-flex productBox align-items-center'>
        <div className='imgWrapper'>
          <div className='img'>
            <img src='https://mironcoder-hotash.netlify.app/images/product/01.webp' className='w-100'/>
          </div>
        </div>
     <div className='info'>
     <h6>Tops and skirt set for Female....</h6>
       <p>Women's exclusive summer Tops and skirt set for Female Tops and skirt set

</p>
     </div>
      </div>
      </td>

    <td>womans</td>
    <td> richman</td>
    <td>
      <div className= ''style={{width:'70px'}}>
      <del className='old'> $21.00</del>
      <span className='new text-danger'> $19.00</span>
      </div>
   
    </td>

    <td>30</td>
    <td>

      <div className='rating d-flex align-items-center'>
      <MdOutlineStar/>
      <h5>4.9</h5>
      <p className='pt-3 p-1' style={{fontSize:'13px' ,opacity:'0.8'}}>(16)</p>
      </div>
   
      
 </td>
    <td>380</td>
    <td>$38k</td>
    <td>
      <div className='actions d-flex align-items-center'>
        <Button className='secondary' color='secondary'><IoEyeSharp/></Button>
        <Button className='success' color='success'><FaPen/></Button>
        <Button className='error' color='error'><RiDeleteBin2Fill/></Button>
      </div>
    </td>
  </tr>




  <tr>
    <td>#1</td>
    <td>

      <div className='d-flex productBox align-items-center'>
        <div className='imgWrapper'>
          <div className='img'>
            <img src='https://mironcoder-hotash.netlify.app/images/product/01.webp' className='w-100'/>
          </div>
        </div>
     <div className='info'>
     <h6>Tops and skirt set for Female....</h6>
       <p>Women's exclusive summer Tops and skirt set for Female Tops and skirt set

</p>
     </div>
      </div>
      </td>

    <td>womans</td>
    <td> richman</td>
    <td>
      <div className= ''style={{width:'70px'}}>
      <del className='old'> $21.00</del>
      <span className='new text-danger'> $19.00</span>
      </div>
   
    </td>

    <td>30</td>
    <td>

      <div className='rating d-flex align-items-center'>
      <MdOutlineStar/>
      <h5>4.9</h5>
      <p className='pt-3 p-1' style={{fontSize:'13px' ,opacity:'0.8'}}>(16)</p>
      </div>
   
      
 </td>
    <td>380</td>
    <td>$38k</td>
    <td>
      <div className='actions d-flex align-items-center'>
        <Button className='secondary' color='secondary'><IoEyeSharp/></Button>
        <Button className='success' color='success'><FaPen/></Button>
        <Button className='error' color='error'><RiDeleteBin2Fill/></Button>
      </div>
    </td>
  </tr>



  
</tbody>

      </table>

      <div className='d-flex tablefooter'>
        <p>showing <b>12</b> of <b>50</b> results</p>
      <Pagination count={50} color="primary" className='pagination' />
      </div>

    </div>

          





          

         </div>

         </div>

         
    </>
  )
}

export default Dashboard
