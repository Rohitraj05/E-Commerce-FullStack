import React, { useContext, useState } from 'react';
import Button from '@mui/material/Button';
import { MdArrowForwardIos, MdDashboard } from "react-icons/md";
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import { BsFillCartCheckFill } from "react-icons/bs";
import { IoMail, IoSettings } from "react-icons/io5";
import { FaBell } from "react-icons/fa";
import { Link } from '@mui/material';
import { IoMdLogOut } from "react-icons/io";
import { Mycontext } from '../../App';
import { FaUserAlt } from "react-icons/fa";
import { RiLoginCircleFill } from "react-icons/ri";
import { FaUserPlus } from "react-icons/fa6";
import { AiOutlineLogout } from "react-icons/ai";


const Sidebar = () => {
  const [activeTab, setActiveTab] = useState(null);
  const [isToggleSubmenu, setIsToggleSubmenu] = useState(false);
  const [activeTabAuth, setActiveTabAuth] = useState(null);
  const [isToggleSubmenuAuth, setIsToggleSubmenuAuth] = useState(false);
  const content=useContext(Mycontext);
  

  const handleSubmenuToggle = (index) => {
    if (activeTab === index) {
      setIsToggleSubmenu(!isToggleSubmenu);
    } else {
      setActiveTab(index);
      setIsToggleSubmenu(true);
    }
  };

  
  const handleSubmenuToggleAuth = (index) => {
    if (activeTabAuth === index) {
      setIsToggleSubmenuAuth(!isToggleSubmenuAuth);
    } else {
      setActiveTabAuth(index);
      setIsToggleSubmenuAuth(true);
    }
  };



  return (
    <div className="sidebar">
      <ul>
        <li>
          <Link href="/">
            <Button className={`w-100 ${activeTab === 0 ? 'active' : ''}`}>
              <span className="icon"><MdDashboard /></span>Dashboard
              <span className="arrow"><MdArrowForwardIos /></span>
            </Button>
          </Link>
        </li>


        <li>
          <Button
            className={`w-100 ${activeTab === 1 ? 'active' : ''}`}
            onClick={() => handleSubmenuToggle(1)}
          >
            <span className="icon"><ShoppingCartIcon /></span>Product
            <span className="arrow"><MdArrowForwardIos /></span>
          </Button>

          {activeTab === 1 && isToggleSubmenu && (
            <div className="submenuWrapper">
              <ul className="submenu">
                <li><Link href="/products">Product List</Link></li>
                <li><Link href="/productsDetails">Product View</Link></li>
                <li><Link href="/product/upload">Product Upload</Link></li>
                <li><Link href="/category/upload">Category Upload</Link></li>
              </ul>
            </div>
          )}
        </li>





        <li>
          
            <Button  className={`w-100 ${activeTabAuth === 1 ? 'active' : ''}`}
            onClick={() => handleSubmenuToggleAuth(1)}>
              <span className="icon"> <FaUserAlt/></span>Authencation
              <span className="arrow"><MdArrowForwardIos /></span>
            </Button>

            {activeTabAuth === 1 && isToggleSubmenuAuth && (
            <div className="submenuWrapper">
              <ul className="submenu">
                <li><Link href="/signup"><FaUserPlus/>Sign up</Link></li>
                <li><Link href="/login"><RiLoginCircleFill/> LOGIN </Link></li>
                <li><Link href="/"><AiOutlineLogout/>Logout</Link></li>
              </ul>
            </div>
          )}
        </li>






        <li>
          <Link href="/">
            <Button className="w-100">
              <span className="icon"><BsFillCartCheckFill /></span>Orders
              <span className="arrow"><MdArrowForwardIos /></span>
            </Button>
          </Link>
        </li>

        <li>
          <Link href="/">
            <Button className="w-100">
              <span className="icon"><IoMail /></span>Message
              <span className="arrow"><MdArrowForwardIos /></span>
            </Button>
          </Link>
        </li>

        <li>
          <Link href="/">
            <Button className="w-100">
              <span className="icon"><FaBell /></span>Notification
              <span className="arrow"><MdArrowForwardIos /></span>
            </Button>
          </Link>
        </li>

        <li>
          <Link href="/">
            <Button className="w-100">
              <span className="icon"><IoSettings /></span>Setting
              <span className="arrow"><MdArrowForwardIos /></span>
            </Button>
          </Link>
        </li>
      </ul>

     <br></br>

     <div className='logoutWrapper'>
        <div className='logoutbox'>

      
     <Button variant="contained"><IoMdLogOut/>Logout</Button>
     </div>
     </div>


    </div>
  );
};

export default Sidebar;
