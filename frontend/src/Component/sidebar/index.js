import React from 'react'
import Slider from '@mui/material/Slider';
import Checkbox from '@mui/material/Checkbox';
import { Button } from '@mui/material';
import FilterAltOutlinedIcon from '@mui/icons-material/FilterAltOutlined';
import baner0 from '../../assets/images/banner-0.png'


function valuetext(value) {
   return `${value}°C`;

}


const label = { inputProps: { 'aria-label': 'Checkbox demo' } };

const Sidebar = () => {



   const [value, setValue] = React.useState([20, 37]);

   const handleChange = (event, newValue) => {
      setValue(newValue);
   };

   return (
      <>
         <div className='sidebar'>
            <div className='card border-0 shadow'>
               <h3>Categories</h3>

               <div className='catlist'>
                  <div className='catitem d-flex align-items-center'>

                     <span className='img'>
                        <img src='https://wp.alithemes.com/html/nest/demo/assets/imgs/theme/icons/category-1.svg' width={30}></img>
                     </span>

                     <h4>Milks & Dairies</h4>

                     <span className='d-flex align-items-center justify-content-center rounded-circle m-lg-auto'>30</span>

                  </div>



                  <div className='catitem d-flex align-items-center'>

                     <span className='img'>
                        <img src='https://wp.alithemes.com/html/nest/demo/assets/imgs/theme/icons/category-1.svg' width={30}></img>
                     </span>

                     <h4>Milks & Dairies</h4>

                     <span className='d-flex align-items-center justify-content-center rounded-circle m-lg-auto'>30</span>

                  </div>




                  <div className='catitem d-flex align-items-center'>

                     <span className='img'>
                        <img src='https://wp.alithemes.com/html/nest/demo/assets/imgs/theme/icons/category-1.svg' width={30}></img>
                     </span>

                     <h4>Milks & Dairies</h4>

                     <span className='d-flex align-items-center justify-content-center rounded-circle m-lg-auto'>30</span>

                  </div>




                  <div className='catitem d-flex align-items-center'>

                     <span className='img'>
                        <img src='https://wp.alithemes.com/html/nest/demo/assets/imgs/theme/icons/category-1.svg' width={30}></img>
                     </span>

                     <h4>Milks & Dairies</h4>

                     <span className='d-flex align-items-center justify-content-center rounded-circle m-lg-auto'>30</span>

                  </div>




                  <div className='catitem d-flex align-items-center'>

                     <span className='img'>
                        <img src='https://wp.alithemes.com/html/nest/demo/assets/imgs/theme/icons/category-1.svg' width={30}></img>
                     </span>

                     <h4>Milks & Dairies</h4>

                     <span className='d-flex align-items-center justify-content-center rounded-circle m-lg-auto'>30</span>

                  </div>



                  <div className='catitem d-flex align-items-center'>

                     <span className='img'>
                        <img src='https://wp.alithemes.com/html/nest/demo/assets/imgs/theme/icons/category-1.svg' width={30}></img>
                     </span>

                     <h4>Milks & Dairies</h4>

                     <span className='d-flex align-items-center justify-content-center rounded-circle m-lg-auto'>30</span>

                  </div>







               </div>
            </div>



            {/* sidebarfilter */}

            <div className='card border-0 shadow'>
               <h3>Fliter by price</h3>

               <Slider
                  min={0}
                  step={1}
                  max={1000}
                  getAriaLabel={() => 'Temperature range'}
                  value={value}
                  onChange={handleChange}
                  valueLabelDisplay="auto"
                  getAriaValueText={valuetext}
                  color='success'
               />


               <div className='d-flex pt-2 pb-2 pricRrange'>
                  <span className="">From: <strong className='text-success'>${value[0]}</strong></span>
                  <span className="m-lg-auto">From: <strong className='text-success'>${value[1]}</strong></span>
               </div>


               <div className='filters'>
                  <h5>Color</h5>

                  <ul className='mb-0'>
                     <li>    <Checkbox {...label} color='success' />  Red (56)</li>

                     <li>    <Checkbox {...label} color='success' />  Red (56)</li>
                     <li>    <Checkbox {...label} color='success' />  Red (56)</li>
                     <li>    <Checkbox {...label} color='success' />  Red (56)</li>
                     <li>    <Checkbox {...label} color='success' />  Red (56)</li>
                     <li>    <Checkbox {...label} color='success' />  Red (56)</li>
                     <li>    <Checkbox {...label} color='success' />  Red (56)</li>
                     <li>    <Checkbox {...label} color='success' />  Red (56)</li>
                     <li>    <Checkbox {...label} color='success' />  Red (56)</li>
                     <li>    <Checkbox {...label} color='success' />  Red (56)</li>
                     <li>    <Checkbox {...label} color='success' />  Red (56)</li>

                  </ul>
               </div>






               <div className='filters '>
                  <h5>Item Condition</h5>

                  <ul>


                     <li>    <Checkbox {...label} color='success' />  New (1506)</li>
                     <li>    <Checkbox {...label} color='success' /> Refurbished (27)</li>
                     <li>    <Checkbox {...label} color='success' />  Used (45)</li>
                     <li>    <Checkbox {...label} color='success' />  New (1506)</li>
                     <li>    <Checkbox {...label} color='success' /> Refurbished (27)</li>
                     <li>    <Checkbox {...label} color='success' />  Used (45)</li>
                     <li>    <Checkbox {...label} color='success' />  New (1506)</li>
                     <li>    <Checkbox {...label} color='success' /> Refurbished (27)</li>
                     <li>    <Checkbox {...label} color='success' />  Used (45)</li>
                     <li>    <Checkbox {...label} color='success' />  New (1506)</li>
                     <li>    <Checkbox {...label} color='success' /> Refurbished (27)</li>
                     <li>    <Checkbox {...label} color='success' />  Used (45)</li>

                  </ul>
               </div>



               <div className='d-flex'>
                  <Button className='mybtn'><FilterAltOutlinedIcon />Filter</Button>
               </div>


            </div>

            <div className=''>
               <img src={baner0} className='w-100' />
            </div>


         </div>

      </>
   )
}

export default Sidebar;
