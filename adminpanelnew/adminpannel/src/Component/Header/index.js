import React, { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import logo from '../../../src/assects/images/Rohit1.png';
import myimg1 from '../../../src/assects/images/Myimg.jpg'; // Fixed path spelling
import Button from '@mui/material/Button';
import { MdOutlineMenuOpen } from 'react-icons/md';
import SearchBox from '../Search';
import { CiLight } from "react-icons/ci";
import { IoMdCart } from "react-icons/io";
import { MdOutlineMail } from "react-icons/md";
import { FaRegBell } from "react-icons/fa";
import MenuIcon from '@mui/icons-material/Menu';

import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import ListItemIcon from '@mui/material/ListItemIcon';
import Divider from '@mui/material/Divider';
import PersonAdd from '@mui/icons-material/PersonAdd';
import Settings from '@mui/icons-material/Settings';
import Logout from '@mui/icons-material/Logout';
import { Mycontext } from '../../App';
import UserAvtarImgComp from '../UserAvtarimg';
import { MdOutlineMenu } from "react-icons/md";

const Header = () => {
  const [anchorEl, setAnchorEl] = useState(null);
  const [notificationsAnchor, setNotificationsAnchor] = useState(null);

  const openNotificationsMenu = Boolean(notificationsAnchor);
  const openAccountMenu = Boolean(anchorEl);

  
     const context=useContext(Mycontext)


  const handleOpenMyAccountMenu = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleCloseMyAccountMenu = () => {
    setAnchorEl(null);
  };

  const handleOpenNotificationsMenu = (event) => {
    setNotificationsAnchor(event.currentTarget);
  };

  const handleCloseNotificationsMenu = () => {
    setNotificationsAnchor(null);
  };

  

  return (
    <>
      <header className="d-flex align-items-center">
        <div className="container-fluid w-100">
          <div className="row d-flex align-items-center w-100 flex-row">
            {/* Logo */}
            <div className="col-sm-2 part1 ">
              <Link to="/" className="d-flex align-items-center logo">
                <img src={logo} className="logo1" alt="Logo" />
                <span className="">OHIT</span>
              </Link>
            </div>

            {
              context.windowWidth>992 && 
               
            <div className="col-sm-3 d-flex align-items-center part2 res-hide">
            <Button className="rounded-circle" style={{ marginRight: '10px' }} onClick={()=>context.setsToggleSidebar(!context.isToggleSidebar)}>   
              {/* <MdOutlineMenuOpen /> */}
              {
                context.isToggleSidebar===false ?  <MdOutlineMenuOpen />: <MenuIcon/>
                
              }
            </Button>
            <SearchBox />
          </div>
            }

           

           

            {/* Actions */}
            <div className="col-sm-7 d-flex align-items-center justify-content-end part3">
              <Button className="rounded-circle" onClick={()=>context.setthememode(!context.thememode)} style={{ marginRight: '20px' }}>
                <CiLight />
              </Button>

              <Button className="rounded-circle" style={{ marginRight: '20px' }}>
                <IoMdCart />
              </Button>

              {/* <Button className="rounded-circle" style={{ marginRight: '20px' }}>
                <MdOutlineMail />
              </Button> */}


              
               {/* Notifications Menu */}
<Button
  className="rounded-circle notification-btn"
  onClick={handleOpenNotificationsMenu}
  style={{ marginRight: '20px' }}
>
  <FaRegBell />
</Button>


<Button
  className="rounded-circle notification-btn"
  onClick={()=>context.openNav()}
  style={{ marginRight: '20px' }}
>
    <MdOutlineMenu/>
</Button>


<Menu
  anchorEl={notificationsAnchor}
  className="notification-menu"
  id="notification-menu"
  open={openNotificationsMenu}
  onClose={handleCloseNotificationsMenu}
  transformOrigin={{ horizontal: 'right', vertical: 'top' }}
  anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
>
  <div className="notification-header">
    <h4>Notifications (12)</h4>
  </div>
  <Divider className="notification-divider mb-3" />
  
  <MenuItem onClick={handleCloseNotificationsMenu} className="notification-item">
    <div className="d-flex align-items-center">
      <div className="notification-img">
        <span className="rounded-circle">
          <img src={myimg1} alt="User" />
        </span>
      </div>
      <div className="notification-info">
        <h4>
          <b>Mahmudul</b> added to his <br/> favorite list 
          <b> Leather belt<br/> Steve Madden</b>
        </h4>
 <p className='' style={{fontSize:'12px' , color:'blue'}}>few sec ago</p>
      </div>

      
      
      
    </div>


    

   
  </MenuItem>



  <MenuItem onClick={handleCloseNotificationsMenu} className="notification-item">
    <div className="d-flex align-items-center">
      <div className="notification-img">
        <span className="rounded-circle">
          <img src={myimg1} alt="User" />
        </span>
      </div>
      <div className="notification-info">
        <h4>
          <b>Mahmudul</b> added to his <br/> favorite list 
          <b> Leather belt<br/> Steve Madden</b>
        </h4>
 <p className='' style={{fontSize:'12px' , color:'blue'}}>few sec ago</p>
      </div>

      
      
      
    </div>


    

   
  </MenuItem>

  


  <MenuItem onClick={handleCloseNotificationsMenu} className="notification-item">
    <div className="d-flex align-items-center">
      <div className="notification-img">
        <span className="rounded-circle">
          <img src={myimg1} alt="User" />
        </span>
      </div>
      <div className="notification-info">
        <h4>
          <b>Mahmudul</b> added to his <br/> favorite list 
          <b> Leather belt<br/> Steve Madden</b>
        </h4>
 <p className='' style={{fontSize:'12px' , color:'blue'}}>few sec ago</p>
      </div>

      
      
      
    </div>


    

   
  </MenuItem>



  <MenuItem onClick={handleCloseNotificationsMenu} className="notification-item">
    <div className="d-flex align-items-center">
      <div className="notification-img">
        <span className="rounded-circle">
          <img src={myimg1} alt="User" />
        </span>
      </div>
      <div className="notification-info">
        <h4>
          <b>Mahmudul</b> added to his <br/> favorite list 
          <b> Leather belt<br/> Steve Madden</b>
        </h4>
 <p className='' style={{fontSize:'12px' , color:'blue'}}>few sec ago</p>
      </div>

      
      
      
    </div>


    

   
  </MenuItem>




  <MenuItem onClick={handleCloseNotificationsMenu} className="notification-item">
    <div className="d-flex align-items-center">
      <div className="notification-img">
        <span className="rounded-circle">
          <img src={myimg1} alt="User" />
        </span>
      </div>
      <div className="notification-info">
        <h4>
          <b>Mahmudul</b> added to his <br/> favorite list 
          <b> Leather belt<br/> Steve Madden</b>
        </h4>
 <p className='' style={{fontSize:'12px' , color:'blue'}}>few sec ago</p>
      </div>

      
      
      
    </div>


    

   
  </MenuItem>



  <MenuItem onClick={handleCloseNotificationsMenu} className="notification-item">
    <div className="d-flex align-items-center">
      <div className="notification-img">
        <span className="rounded-circle">
          <img src={myimg1} alt="User" />
        </span>
      </div>
      <div className="notification-info">
        <h4>
          <b>Mahmudul</b> added to his <br/> favorite list 
          <b> Leather belt<br/> Steve Madden</b>
        </h4>
 <p className='' style={{fontSize:'12px' , color:'blue'}}>few sec ago</p>
      </div>

      
      
      
    </div>


    

   
  </MenuItem>



  <MenuItem onClick={handleCloseNotificationsMenu} className="notification-item">
    <div className="d-flex align-items-center">
      <div className="notification-img">
        <span className="rounded-circle">
          <img src={myimg1} alt="User" />
        </span>
      </div>
      <div className="notification-info">
        <h4>
          <b>Mahmudul</b> added to his <br/> favorite list 
          <b> Leather belt<br/> Steve Madden</b>
        </h4>
 <p className='' style={{fontSize:'12px' , color:'blue'}}>few sec ago</p>
      </div>

      
      
      
    </div>


    

   
  </MenuItem>



  <MenuItem onClick={handleCloseNotificationsMenu} className="notification-item">
    <div className="d-flex align-items-center">
      <div className="notification-img">
        <span className="rounded-circle">
          <img src={myimg1} alt="User" />
        </span>
      </div>
      <div className="notification-info">
        <h4>
          <b>Mahmudul</b> added to his <br/> favorite list 
          <b> Leather belt<br/> Steve Madden</b>
        </h4>
 <p className='' style={{fontSize:'12px' , color:'blue'}}>few sec ago</p>
      </div>

      
      
      
    </div>


    {/* <div className="view-all-notifications">
                  <Button
                    fullWidth
                    variant="contained"
                    color="primary"
                    onClick={() => alert('Redirect to notifications page')}
                  >
                    View All Notifications
                  </Button>
                </div> */}

   
  </MenuItem>
</Menu>




{

 context.islogin!==true ? 
<Link to={'./login'}>  <Button className='bg-success  text-white btn-lg btn-round' >Sign In</Button></Link>
  :

  <div className="myAccWrapper">
  <Button onClick={handleOpenMyAccountMenu}>
    <div className="myAcc d-flex align-items-center">
       <div>
        <UserAvtarImgComp img={myimg1}/>
       </div>
      

      <div className="userinfo res-hide">
        <h4>Rohit Raj</h4>
        <p className="mb-0 p">@rohit</p>
      </div>
    </div>
  </Button>
  <Menu
    anchorEl={anchorEl}
    id="account-menu"
    open={openAccountMenu}
    onClose={handleCloseMyAccountMenu}
    transformOrigin={{ horizontal: 'right', vertical: 'top' }}
    anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
  >
    <Divider />
    <MenuItem onClick={handleCloseMyAccountMenu}>
      <ListItemIcon>
        <PersonAdd fontSize="small" />
      </ListItemIcon>
      My Account
    </MenuItem>
    <MenuItem onClick={handleCloseMyAccountMenu}>
      <ListItemIcon>
        <Settings fontSize="small" />
      </ListItemIcon>
      Reset Password
    </MenuItem>
    <MenuItem onClick={handleCloseMyAccountMenu}>
      <ListItemIcon>
        <Logout fontSize="small" />
      </ListItemIcon>
      Logout
    </MenuItem>
  </Menu>
</div>

}

              {/* My Account */}
             
            </div>
          </div>
        </div>
      </header>
    </>
  );
};

export default Header;
