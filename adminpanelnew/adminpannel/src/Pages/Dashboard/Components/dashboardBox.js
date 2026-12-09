import React, { useEffect } from 'react'
import { HiDotsVertical } from "react-icons/hi";
import Button from '@mui/material/Button';
import TrendingDownIcon from '@mui/icons-material/TrendingDown';
import { MdStackedLineChart } from "react-icons/md";
import TrendingUpIcon from '@mui/icons-material/TrendingUp';

import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import { GiBackwardTime } from "react-icons/gi";
import Product from '../../products';






const DashboardBox = (props) => {

  // useEffect {()=>{
  //   console.log(props.color)
  // },[]}

  const ITEM_HEIGHT = 48;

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

          


<Button className='dashboardBox' style={{
        //  background-image: linear-gradient(to right, red , yellow);
        backgroundImage: `linear-gradient(to right, ${props.color?.[0]}, ${props.color?.[1]})`
 }}>



        {
          props.grow === true ?
            <span className='chart'> <TrendingUpIcon /></span>
            :

            <span className='chart'> <TrendingDownIcon /></span>

        }

       


        <div className='d-flex w-100'>
          
          <div className='col1'>
            <h4 className='text-white'>Total Users</h4>
            <span className='text-white'>277</span>
          </div>


          <div className='' style={{ marginLeft: 'auto' }}>
            <span className='icon'>
              {props.icon}
            </span>
          </div>


        </div>


        <div className='d-flex align-items-center w-100 bottomEle'>
          <h6 className='text-white mb-0 mt-0'>  Last Months</h6>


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



      </Button>
    </>
  )
}

export default DashboardBox