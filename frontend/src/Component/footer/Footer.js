import React from 'react'
import './Footer.css';
import incon1 from '../../assets/images/icon-1.svg'
import incon2 from '../../assets/images/icon-2.svg'
import incon3 from '../../assets/images/icon-3.svg'
import incon4 from '../../assets/images/icon-4.svg'
import incon5 from '../../assets/images/icon-5.svg'
import logo from '../../assets/images/logo.svg'
import googleplay from '../../assets/images/google-play.jpg'
import appstore from '../../assets/images/app-store.jpg'
import payment from '../../assets/images/payment-method.png'

import AddLocationAltOutlinedIcon from '@mui/icons-material/AddLocationAltOutlined';
import HeadphonesOutlinedIcon from '@mui/icons-material/HeadphonesOutlined';
import AttachEmailOutlinedIcon from '@mui/icons-material/AttachEmailOutlined';
import WatchLaterOutlinedIcon from '@mui/icons-material/WatchLaterOutlined';
// import HeadphonesOutlinedIcon from '@mui/icons-material/HeadphonesOutlined';
import FacebookOutlinedIcon from '@mui/icons-material/FacebookOutlined';
import TwitterIcon from '@mui/icons-material/Twitter';
import InstagramIcon from '@mui/icons-material/Instagram';
import YouTubeIcon from '@mui/icons-material/YouTube';

import NewsLetter from "../../Component/NewsLetter/index.js";
import banner5 from '../../assets/images/banner-9.png';

import { Link } from 'react-router-dom';

const Footer = () => {
  return (

    <>


      <section className="newsLetterSection">
        <div className="container-fluid">
          <div className="box d-flex align-items-center">

            <div className="info">
              <h2>Stay home & get your daily
                needs from our shop</h2>

              <p>Start You'r Daily Shopping with Nest Mart</p><br></br><br></br>

              <NewsLetter />

            </div>


            <div className="img">
              <img src={banner5} />
            </div>
          </div>
        </div>



      </section>







      <div className='footerWrapper'>
        <div className='footerBanners'>
          <div className='container-fluid'>
            <div className='row'>
              <div className='col'>
                <div className='box d-flex align-items-center w-100'>

                  <span>
                    <img src={incon1} />
                  </span>
                  <div className='info'>

                    <h4>Best prices</h4>
                    <p>Orders $50 or more</p>
                  </div>

                </div>
              </div>




              <div className='col'>
                <div className='box d-flex align-items-center w-100'>

                  <span>
                    <img src={incon2} />
                  </span>
                  <div className='info'>

                    <h4>Free delivery</h4>
                    <p>24/7 amazing services</p>
                  </div>

                </div>
              </div>


              <div className='col'>
                <div className='box d-flex align-items-center w-100'>

                  <span>
                    <img src={incon3} />
                  </span>
                  <div className='info'>

                    <h4>Great daily deal</h4>
                    <p>When you sign up</p>
                  </div>

                </div>
              </div>


              <div className='col'>
                <div className='box d-flex align-items-center w-100'>

                  <span>
                    <img src={incon4} />
                  </span>
                  <div className='info'>
                    <h4>Wide assor..</h4>
                    <p>Mega Discounts
                    </p>
                  </div>

                </div>
              </div>


              <div className='col'>
                <div className='box d-flex align-items-center w-100'>

                  <span>
                    <img src={incon5} />
                  </span>
                  <div className='info'>
                    <h4>Easy returns</h4>
                    <p>Within 30 days</p>
                  </div>

                </div>
              </div>
            </div>
          </div>
        </div>


        {/* 
 footer */}



        <footer>
          <div className='container-fluid'>
            <div className='row'>
              <div className='col-md-3 part1'>

                <Link to=''> <img src={logo} /></Link> <br /> <br />

                <p>Awesome grocery store website template</p>

                <p><AddLocationAltOutlinedIcon /><strong> Address:</strong>  84313 - muzaffarpur......</p>
                <p><HeadphonesOutlinedIcon /><strong>Call Us:</strong>(+91) -  90772.....📲</p>
                <p><AttachEmailOutlinedIcon /><strong>Email:</strong>rohiraj20@gmail.com 📩</p>
                <p><WatchLaterOutlinedIcon /><strong>Hours:</strong>10:00 - 18:00, Mon - Sat</p>

              </div>


              <div className='col-md-6 part2'>
                <div className='row'>
                  <div className='col'>
                    <h3>Company</h3>
                    <ul className='footer-list mb-sm-5 mb-md-0'>
                      <li>
                        <Link to='#'>About us</Link>
                      </li>

                      <li>
                        <Link to='#'>Delivery Information
                        </Link>
                      </li>

                      <li>
                        <Link to='#'>Privacy Policy
                        </Link>
                      </li>

                      <li>
                        <Link to='#'>  Terms & Conditions</Link>
                      </li>

                      <li>
                        <Link to='#'>Contact Us
                        </Link>
                      </li>

                      <li>
                        <Link to='#'>Support Center
                        </Link>
                      </li>


                      <li>

                        <Link to='#'>Careers</Link>
                      </li>


                    </ul>
                  </div>



                  <div className='col'>
                    <h3>Account</h3>
                    <ul className='footer-list mb-sm-5 mb-md-0'>
                      <li>
                        <Link to='#'>About us</Link>
                      </li>

                      <li>
                        <Link to='#'>Delivery Information
                        </Link>
                      </li>

                      <li>
                        <Link to='#'>Privacy Policy
                        </Link>
                      </li>

                      <li>
                        <Link to='#'>  Terms & Conditions</Link>
                      </li>

                      <li>
                        <Link to='#'>Contact Us
                        </Link>
                      </li>

                      <li>
                        <Link to='#'>Support Center
                        </Link>
                      </li>


                      <li>

                        <Link to='#'>Careers</Link>
                      </li>


                    </ul>
                  </div>








                  <div className='col'>
                    <h3>Corporate</h3>
                    <ul className='footer-list mb-sm-5 mb-md-0'>
                      <li>
                        <Link to='#'>About us</Link>
                      </li>

                      <li>
                        <Link to='#'>Delivery Information
                        </Link>
                      </li>

                      <li>
                        <Link to='#'>Privacy Policy
                        </Link>
                      </li>

                      <li>
                        <Link to='#'>  Terms & Conditions</Link>
                      </li>

                      <li>
                        <Link to='#'>Contact Us
                        </Link>
                      </li>

                      <li>
                        <Link to='#'>Support Center
                        </Link>
                      </li>


                      <li>

                        <Link to='#'>Careers</Link>
                      </li>


                    </ul>
                  </div>



                  <div className='col'>
                    <h3>Popular</h3>
                    <ul className='footer-list mb-sm-5 mb-md-0'>
                      <li>
                        <Link to='#'>About us</Link>
                      </li>

                      <li>
                        <Link to='#'>Delivery Information
                        </Link>
                      </li>

                      <li>
                        <Link to='#'>Privacy Policy
                        </Link>
                      </li>

                      <li>
                        <Link to='#'>  Terms & Conditions</Link>
                      </li>

                      <li>
                        <Link to='#'>Contact Us
                        </Link>
                      </li>

                      <li>
                        <Link to='#'>Support Center
                        </Link>
                      </li>


                      <li>

                        <Link to='#'>Careers</Link>
                      </li>


                    </ul>
                  </div>







                </div>


              </div>


              {/* playstore */}

              <div className='col-md-3 part3'>
                <h3>Install App</h3>
                <br />
                <p>From App Store or Google Play</p>

                <div className=' d-flex'>
                  <Link to="#"> <img src={appstore} className='w-100' /></Link>
                  <Link to="#"> <img src={googleplay} className='mx-2 w-100' /></Link>
                </div>

                <br />
                <p>Secured Payment Gateways</p>
                <img src={payment} />


              </div>


            </div>


            <hr></hr>

            <div className='row lastString'>
              <div className='col-md-3'>
                <p>© 2022, Nest - HTML Ecommerce Template
                  All rights reserved
                </p>

              </div>


              <div className="col-md-6 d-flex">

                <div className='m-auto d-flex align-items-center'>
                  <div className="phone d-flex align-items-center mx-5">
                    <span>  <HeadphonesOutlinedIcon /> </span>
                    <div className="info ">
                      <h3 className="mb-0 text-success">1900 - 888</h3>
                      <p className="mb-0">24*7 Support center</p>
                    </div>
                  </div>


                  <div className="phone d-flex align-items-center">
                    <span>  <HeadphonesOutlinedIcon /> </span>
                    <div className="info ">
                      <h3 className="mb-0 text-success">1900 - 888</h3>
                      <p className="mb-0">24*7 Support center</p>
                    </div>
                  </div>



                </div>
              </div>


              <div className='col-md-3 part-3'>
                <div className='d-flex align-items-center'>
                  <h5>Follow us:</h5>
                  <ul className='list list-inline'>
                    <li className='list-inline-item'>
                      <Link to={''}><FacebookOutlinedIcon /></Link>
                    </li>

                    <li className='list-inline-item'>
                      <Link to={''}><TwitterIcon /></Link>
                    </li>

                    <li className='list-inline-item'>
                      <Link to={''}><YouTubeIcon /></Link>
                    </li>


                    <li className='list-inline-item'>
                      <Link to={''}><InstagramIcon /></Link>
                    </li>



                  </ul>
                </div>

              </div>


            </div>


          </div>

        </footer>


      </div>
    </>
  )
}

export default Footer;
