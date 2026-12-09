import React, { useContext, useEffect, useRef, useState } from "react";
import '../header/Header.css';
import Logo from '../../assets/images/logo.png';
import SearchIcon from '@mui/icons-material/Search';
import Selectdrop from "../selectDrop/Selectdrop";
import axios from 'axios';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import iconscompare from "../../assets/images/icon-compare.svg";
import Wishlist from "../../assets/images/icon-heart.svg";
import cart from "../../assets/images/icon-cart.svg";
import account from "../../assets/images/icon-user.svg";
import Button from '@mui/material/Button';
import PersonOutlineOutlinedIcon from '@mui/icons-material/PersonOutlineOutlined';
//import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import FavoriteBorderOutlinedIcon from '@mui/icons-material/FavoriteBorderOutlined';
import SettingsOutlinedIcon from '@mui/icons-material/SettingsOutlined';
import ExitToAppOutlinedIcon from '@mui/icons-material/ExitToAppOutlined';
import { ClickAwayListener } from '@mui/base/ClickAwayListener';
import Nav from "./nav/Nav";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";
import Context from "../../Context";
import { setUser } from "../../features/userSlice";
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import { IoMdLogIn } from "react-icons/io";
import { CgProfile } from "react-icons/cg";

import Menu from '@mui/material/Menu';
import myimg1 from '../../assets/images/Myimg.jpg'
import MenuItem from '@mui/material/MenuItem';
import ListItemIcon from '@mui/material/ListItemIcon';
import Divider from '@mui/material/Divider';
import PersonAdd from '@mui/icons-material/PersonAdd';
import Settings from '@mui/icons-material/Settings';
import Logout from '@mui/icons-material/Logout';
import UserAvtarimg from "../../userAvtarImgComp";
import { auto } from "@popperjs/core";






const Header = () => {



    const [isopenDropDown, setisopenDropDown] = useState(false);
    const [anchorEl, setAnchorEl] = useState(null);
    const openAccountMenu = Boolean(anchorEl);


    const headerRef = useRef();


    const handleOpenMyAccountMenu = (event) => {
        setAnchorEl(event.currentTarget);
    };

    const handleCloseMyAccountMenu = () => {
        setAnchorEl(null);
    };




    const [Categories, setCategories] = useState([
        "Milks and Dairies",
        "Wines & Drinks",
        "Clothing & beauty",
        "Fresh Seafood",
        "Pet Foods & Toy",
        "Fast food",
        "Baking material",
        "Vegetables",
        "Bread and Juice",
        "Fresh Fruit",
        "Wines & Drinks",
        "Baking material",
        "Vegetables",
        "Bread and Juice",
        "Fresh Fruit",
        "Wines & Drinks"
    ]);

    const [countryList, setCountryList] = useState([]); // State for country list
    const [loadingCountries, setLoadingCountries] = useState(true); // State for loading indicator
    const [notificationsAnchor, setNotificationsAnchor] = useState(null);

    const handleCloseNotificationsMenu = () => {
        setNotificationsAnchor(null);
    };

    useEffect(() => {
        getCountry('https://countriesnow.space/api/v0.1/countries/');
    }, []);

    const getCountry = async (url) => {
        try {
            const res = await axios.get(url);
            if (res && res.data) {
                // Extract country names and update state
                const countries = res.data.data.map((item) => item.country);
                setCountryList(countries);
                setLoadingCountries(false); // Set loading to false once data is fetched
            }
        } catch (error) {
            console.error("Error fetching countries:", error.message);
            setLoadingCountries(false); // Stop loading even if there's an error
        }
    };


    // useEffect(()=>{
    //     window.addEventListener("scroll",()=>{
    //         let position= window.pageYOffset;
    //         // console.log(position)
    //         if(position>100){
    //  headerRef.current.classList.add('fixed');

    //         }else{
    //             headerRef.current.classList.remove('fixed');
    //         }
    //     })
    // },[])
    const user = useSelector(state => state.user);
    console.log(user)
    useEffect(() => {
    }, [])
    useEffect(() => {
        const handleScroll = () => {
            if (window.pageYOffset > 100) {
                headerRef.current.classList.add('fixed');
            } else {
                headerRef.current.classList.remove('fixed');
            }
        };

        // Attach the scroll event listener
        window.addEventListener('scroll', handleScroll);

        // Cleanup event listener on component unmount
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // cART FUNCTIONALITY
    const { fetchCartItems, cartItems } = useContext(Context)

    useEffect(() => {
        fetchCartItems();
    }, [])
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const handleLogout = async () => {
        try {
            const response = await fetch(process.env.REACT_APP_SERVER + "/api/user/logout", {
                method: "GET",
                credentials: "include"
            })
            const responseData = await response.json();
            if (responseData?.success) {
                toast.success(responseData?.message);
                navigate("/")
                dispatch(setUser(null))
            } else {
                toast.error(responseData?.message)
            }
        } catch (error) {
            console.log("Something went wrong !")
        }
    }

    const [searchQuery, setSearchQuery] = useState('');
    const [searchedProduct, setSeachProduct] = useState([]);

    const searchItem = async () => {
        if (!searchQuery) return;
        try {
            const response = await fetch(process.env.REACT_APP_SERVER + `/api/product/search-product`, {
                method: "POST",
                headers: {
                    "content-type": "application/json"
                },
                body: JSON.stringify({ searchQuery })

            })

            const responseData = await response.json();
            setSeachProduct(responseData?.products)
            navigate("/search", { state: searchedProduct });
            console.log(searchedProduct);
        } catch (error) {
            console.log(error);
        }
    }

    useEffect(() => {
        searchItem();
    }, [searchQuery])



    return (
        <>
            <div className="headerWrapper" ref={headerRef}>
                <header>
                    <div className="container-fluid">
                        <div className="row">

                            {/* Logo */}
                            <div className="col-sm-2 img-fluid" style={{ height: 50, marginTop: '-80px' }}>
                                <Link to={'/'}>
                                    <img src={Logo} alt="Logo" />
                                </Link>

                            </div>

                            {/* Header Search */}

                            <div className="col-sm-5">
                                <div className="headerSearch d-flex align-items-center">
                                    <Selectdrop data={Categories} placeholder={'All Categories'} icon={false} />

                                    <div className="search">
                                        <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search for items..." />
                                        <SearchIcon className="searchIcon cursor" />
                                    </div>
                                </div>
                            </div>

                            {/* Country Dropdown */}
                            <div className="col-sm-5 d-flex align-items-center">
                                <div className="ml-auto d-flex align-items-center">
                                    <div className="countryWrapper">
                                        {loadingCountries ? (
                                            <div>Loading countries...</div> // Display a loading message or spinner
                                        ) : (
                                            <Selectdrop data={countryList} placeholder={'Your Location'} icon=
                                                <LocationOnOutlinedIcon style={{ opacity: '0.5' }} /> />
                                        )}
                                    </div>
                                    <ClickAwayListener onClickAway={() => setisopenDropDown(false)}>



                                        <ul className="list list-inline mb-0 headertabs d-flex" style={{ marginLeft: "-25px" }}>
                                            <li className="list-inline-item">
                                                <span onClick={() => {
                                                    !user.user && toast.error('please login first !')
                                                }}>
                                                    <span className="badge bg-success rounded-circle ">3</span>
                                                    <img src={iconscompare} alt="iconcomapre" /> compare</span>
                                            </li>




                                            <li className="list-inline-item">
                                                <span>
                                                    <span onClick={() => {
                                                        !user?.user && toast.error('please login first !')
                                                    }} className="badge bg-success rounded-circle ">3</span>
                                                    <img src={Wishlist} alt="iconcomapre" /> Wishlist</span>
                                            </li>





                                            <li className="list-inline-item" >
                                                <Link to={'./cart'} style={{ textDecoration: 'none', color: 'black' }}>
                                                    <span>
                                                        <span className="badge bg-success rounded-circle ">{cartItems.length}</span>
                                                        <img src={cart} alt="iconcomapre" /> Cart</span>
                                                </Link>
                                            </li>




                                            <li className="list-inline-item">


                                                <span onClick={() => setisopenDropDown(!isopenDropDown)}>

                                                    {
                                                        !user?.user ? <span> <img src={account} alt="iconcomapre" /> Account </span> : <div style={{ height: '50px', width: '50px', borderRadius: '100%', background: 'linear-gradient(to bottom, #33ccff 0%, #ff99cc 100%)', textAlign: 'center', color: 'yellow', fontSize: '40px', fontWeight: 'bold', lineHeight: '40px', marginTop: "-10px", marginLeft: '5px' }}>{user?.user.name[0]} </div>
                                                    }

                                                </span>

                                                {
                                                    isopenDropDown !== false &&

                                                    <ul className="dropdownmenu">
                                                        {
                                                            !user?.user ? <div>
                                                                <li> <Link to={"/login"}><Button> <LocationOnOutlinedIcon />Login</Button></Link> </li>
                                                                <li> <Link to={"/signup"}><Button> <LocationOnOutlinedIcon />Register</Button></Link> </li></div> : <div>
                                                                <li><Button className='align-items-center'> <PersonOutlineOutlinedIcon />My Account</Button></li>

                                                                <li> <Link to={"/ordertracking"}> <Button> <LocationOnOutlinedIcon /> Order Tracking</Button>
                                                                </Link>

                                                                </li>

                                                                <li><Button> <FavoriteBorderOutlinedIcon />My Wishlist</Button></li>
                                                                <li><Button> <SettingsOutlinedIcon />Setting</Button></li>
                                                                <li><Button onClick={() => handleLogout()}><ExitToAppOutlinedIcon /> Sign out</Button></li>
                                                            </div>
                                                        }

                                                    </ul>

                                                }


                                            </li>


                                        </ul>
                                    </ClickAwayListener>


                                </div>


                            </div>


                        </div>
                    </div>
                </header>

                <Nav />
            </div>

            <div className="afterHeader">

            </div>


        </>
    );
};

export default Header;
