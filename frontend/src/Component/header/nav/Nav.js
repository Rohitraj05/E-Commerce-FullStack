import React, { useEffect } from "react";
import './Nav.css';
import Button from '@mui/material/Button';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import GridViewOutlinedIcon from '@mui/icons-material/GridViewOutlined';
import { Link, useNavigate } from "react-router-dom";
import HeadphonesOutlinedIcon from '@mui/icons-material/HeadphonesOutlined';
import { useSelector } from "react-redux";
import Categorypage from "../../category/categorypage";
// import ContactPage from "../../../pages/Contact";

const Nav = () => {

    const navigate = useNavigate();


    return (
        <>
            <div className="nav d-flex align-items-center">
                <div className="container-fluid">
                    <div className="row position-relative">
                        {/* Section 1 */}

                        <div className="col-sm-3 part1 d-flex align-items-center">
                            <Button className="cattab"
                                variant="contained"
                                sx={{ backgroundColor: 'green', color: 'white' }}
                                onClick={() => navigate('/Categorypage')}
                            >
                                <GridViewOutlinedIcon /> &nbsp;   Browse All Categories <ArrowDropDownIcon />
                            </Button>
                        </div>


                        {/* Section 2 */}
                        <div className="col-sm-7 part2 position-static">
                            <nav>
                                <ul className="list list-inline mb-0">

                                    <li className="list-inline-item">
                                        <Button><Link to={'/'}>Home</Link></Button>
                                    </li>

                                    <li className="list-inline-item">
                                        <Button>
                                            <Link to="/about-us">About</Link>
                                        </Button>
                                    </li>

                                    <li className="list-inline-item">
                                        <Button><Link to={'/'}>Shop</Link></Button>
                                    </li>

                                    <li className="list-inline-item">
                                        <Button><Link to={'./productdetails'}>Venders</Link></Button>


                                    </li>


                                    <li className="list-inline-item position-static">
                                        <Button><Link>Mega menu
                                            <ArrowDropDownIcon />
                                        </Link></Button>

                                        <div className="dropdowm_menu meghamenu w-100">

                                            <div className="row">
                                                <div className="col">
                                                    <h4 className='text-success'>Fruits & Vegetables</h4>
                                                    <ul className="mt-3 mb-0" >
                                                        <li> <Link to="">Apple</Link></li>
                                                        <li><Link to="">Banana</Link></li>
                                                        <li><Link to> Kiwi</Link></li>
                                                        <li><Link to="">Guava</Link></li>
                                                        <li> <Link to="">Onion</Link> </li>
                                                        <li><Link to="">Ginger</Link></li>
                                                    </ul>
                                                </div>



                                                <div className="col">
                                                    <h4 className='text-success'>Breakfast & Dairy</h4>

                                                    <ul className="mt-3 mb-0" >
                                                        <li> <Link to="">Milk & Flavoured Milk</Link></li>
                                                        <li><Link to="">Butter & Margarine</Link></li>
                                                        <li><Link to> Bread</Link></li>
                                                        <li><Link to="">Marmalades</Link></li>
                                                        <li> <Link to="">Sour Cream</Link> </li>
                                                        <li><Link to="">  Cheese</Link></li>
                                                    </ul>

                                                </div>




                                                <div className="col">
                                                    <h4 className='text-success'> Meat & SeaFood</h4>

                                                    <ul className="mt-3 mb-0" >
                                                        <li> <Link to=""> Breakfast & Sausage</Link></li>
                                                        <li><Link to=""> Dinner Sausage</Link></li>
                                                        <li><Link to> Chicken</Link></li>
                                                        <li><Link to=""> Sliced Daily Meat</Link></li>
                                                        <li> <Link to="">Wild Caught Fillets</Link> </li>
                                                        <li><Link to="">  Crab and ShellFish</Link></li>
                                                    </ul>

                                                </div>



                                                <div className="col">
                                                    <img src="https://cityfurnish.com/blog/wp-content/uploads/2023/08/healthy-positive-happy-woman-holding-paper-shopping-bag-full-fruit-vegetables-min.jpg" className="w-100" />
                                                </div>



                                            </div>

                                        </div>


                                    </li>

                                    <li className="list-inline-item">
                                        <Button><Link to={'/blog'}>Blog</Link></Button>
                                    </li>

                                    <li className="list-inline-item">
                                        <Button><Link>Pages
                                            <ArrowDropDownIcon />
                                        </Link></Button>


                                        <div className="dropdowm_menu">
                                            <ul>
                                                <li><Button>
                                                    <Link to="/about-us">About us</Link>
                                                </Button></li>

                                                <li><Button>
                                                    <Link to="/contactpage"> Contact</Link>
                                                </Button></li>

                                                <li><Button>
                                                    <Link to="/">My Account</Link>
                                                </Button></li>

                                                <li><Button>
                                                    <Link to="/login"> Login</Link>
                                                </Button></li>

                                                <li><Button>
                                                    <Link to="/signup"> Register</Link>
                                                </Button></li>

                                                <li><Button>
                                                    <Link to="/forgetpassword"> Forget password</Link>
                                                </Button></li>

                                                <li><Button>
                                                    <Link to="/resetpassword"> Reset Password</Link>
                                                </Button></li>

                                                <li><Button>
                                                    <Link to="/about"> Purchase Guide</Link>
                                                </Button></li>

                                                <li><Button>
                                                    <Link to="/about"> Privacy Policy</Link>
                                                </Button></li>

                                                <li><Button>
                                                    <Link to="/TermsOfService"> Terms of Service</Link>
                                                </Button></li>

                                                <li><Button>
                                                    <Link to="/about"> 404 page</Link>
                                                </Button></li>


                                            </ul>

                                        </div>


                                    </li>

                                    <li className="list-inline-item">
                                        <Button><Link to={'/contactpage'}>Contact</Link></Button>
                                    </li>
                                </ul>
                            </nav>
                        </div>

                        {/* Section 3 */}
                        <div className="col-sm-2 part3 d-flex align-items-center">

                            <div className="phone d-flex align-items-center">
                                <span>  <HeadphonesOutlinedIcon /> </span>
                                <div className="info ">
                                    <h3 className="mb-0 text-success">9507726...</h3>
                                    <p className="mb-0">24*7 Support center</p>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Nav;
