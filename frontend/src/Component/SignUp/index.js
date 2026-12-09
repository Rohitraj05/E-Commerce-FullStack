import React from 'react';
import { useContext, useEffect, useState } from 'react'
// import React, { useContext, useEffect, useState } from 'react'

// import logo from '../../assects/images/Rohit1.png'
import { Mycontext } from '../../App';
import { MdMarkEmailUnread } from "react-icons/md";
import { RiLockPasswordFill } from "react-icons/ri";
import { IoEyeOff } from "react-icons/io5";
import { IoEye } from "react-icons/io5";
// import { Button } from 'bootstrap';
import Button from '@mui/material/Button';
import { Link, useNavigate } from 'react-router-dom';
import { FcGoogle } from "react-icons/fc";
import { FaFacebookF } from "react-icons/fa6";
import { FaRegCircleUser } from "react-icons/fa6";
import { IoShieldHalfOutline } from "react-icons/io5";
import FormControlLabel from '@mui/material/FormControlLabel';
import Checkbox from '@mui/material/Checkbox';
import { AiOutlineHome } from "react-icons/ai";
import './style.css'
import axios from 'axios';
import toast from 'react-hot-toast';

const Signup = () => {

  const [inputindex, setinputindex] = useState(null);
  const [isShowPassword, setisShowPassword] = useState(false);
  const [isShowconfirmPassword, setisShowconfirmPassword] = useState(false);
  const [name, setname] = useState('');
  const [email, setemail] = useState('');
  const [password, setpassword] = useState('');
  const [confirmpassword, setconfirmpassword] = useState('');

  const handlename = (e) => {
    setname(e.target.value)
    console.log(e.target.value);
  }


  const handleemail = (e) => {
    setemail(e.target.value);
    console.log(setemail)
  }

  const handlepassword = (e) => {
    setpassword(e.target.value);
    console.log(handlepassword)
  }

  const handleconfirmpassword = (e) => {
    setconfirmpassword(e.target.value)
    console.log(handleconfirmpassword)
  }

  const navigate = useNavigate();


  const handlesubmit = async () => {
    try {

      const url = process.env.REACT_APP_SERVER + '/api/user/signup'
      const data = {
        name: name,
        email: email,
        password: password
      }



      const response = await fetch(url, {
        method: "POST",
        headers: {
          "content-type": "application/json"
        },
        body: JSON.stringify(data)
      })

      const responseData = await response.json();
      if (responseData.success) {
        toast.success(responseData.message);
        navigate("/login");
      } else {
        toast.error(responseData.message);
      }
    } catch (error) {
      console.log(error)
      toast.error("Something went wrong ");
    }
  }



  //   const context= useContext(Mycontext)


  //   useEffect(()=>{
  //    context.setisHideSiderbarAndHeader(true);
  //    window.scroll(0,0);
  //   },[]);


  const focousInput = (index) => {
    setinputindex(index);
  }

  return (
    <>
      <img src='https://img.freepik.com/free-vector/realistic-polygonal-background_23-2148921890.jpg' className='backimg' />
      <section className='loginSection signupSection ' style={{ marginBottom: '100px ', marginTop: "-60px" }} >

        <div className='row' >

          <div className='col-md-4 d-flex align-items-center flex-column part1 justify-content-center' >
            {/* <h1>Best ux/ui fashion<br></br> <span className='text-primary'>ecommerce dashboard </span><br></br> & admin panel</h1>
         <p>Elit Iusto dolore libero recusandae dolor dolores explicabo ullam cum facilis<br></br> aperiam alias odio quam excepturi molestiae omnis inventore. Repudiandae <br></br>officia placeat amet consectetur dicta dolorem quo</p>
         <div className='w-100 mt-4 justify-content-center'> */}

            {/* <Link to={'/'}> <Button className='btn-blue btn-lg btn1 btn-big'> <AiOutlineHome/>Go To Home</Button></Link> */}

          </div>

          {/* </div> */}



          {/* register page */}

          <div className='col-md-4'>
            <div className='loginbox text-center'>
              <div className='logo '>
                {/* <img src={logo} width={'90px'}/> */}
                <h5 className=''>Register a New Account</h5>

              </div>



              <div className='Wrapper mt-3 card border p-4'>
                <form>

                  <div className={`form-group mb-3 position-relative ${inputindex === 0 && 'focus'}`}>
                    <span className='icon'><FaRegCircleUser /></span>
                    <input type='text' value={name} className='form-control' placeholder='enter your name... ' onFocus={() => focousInput(0)} onBlur={() => setinputindex(null)} autoFocus onChange={(e) => {
                      handlename(e)
                    }} />
                  </div>



                  <div className={`form-group mb-3 position-relative ${inputindex === 1 && 'focus'}`}>
                    <span className='icon'><MdMarkEmailUnread /></span>
                    <input type='text' value={email} className='form-control' placeholder='enter your email... ' onFocus={() => focousInput(1)} onBlur={() => setinputindex(null)} onChange={(e) => {
                      handleemail(e)
                    }} />
                  </div>


                  {/* password */}
                  <div className={`form-group mb-3 position-relative ${inputindex === 2 && 'focus'}`}>
                    <span className='icon'> <RiLockPasswordFill /></span>
                    <input type={`${isShowPassword === true ? 'text' : 'password'}`} className='form-control' placeholder='enter your password... ' value={password} onFocus={() => focousInput(2)} onBlur={() => setinputindex(null)} onChange={(e) => {
                      handlepassword(e);
                    }} />

                    <span className='toggleshowpassword' onClick={() => setisShowPassword(!isShowPassword)}>
                      {
                        isShowPassword === true ? <IoEye /> : <IoEyeOff />
                      }

                    </span>
                  </div>


                  {/* confirm password */}
                  <div className={`form-group mb-3 position-relative ${inputindex === 3 && 'focus'}`}>
                    <span className='icon'>  <IoShieldHalfOutline /></span>
                    <input type={`${isShowconfirmPassword === true ? 'text' : 'password'}`} className='form-control' placeholder='enter your Confirm password... ' value={confirmpassword} onFocus={() => focousInput(3)} onBlur={() => setinputindex(null)} onChange={(e) => {
                      handleconfirmpassword(e);
                    }} />

                    <span className='toggleshowpassword' onClick={() => setisShowconfirmPassword(!isShowconfirmPassword)}>
                      {
                        isShowconfirmPassword === true ? <IoEye /> : <IoEyeOff />
                      }

                    </span>
                  </div>


                  <FormControlLabel control={<Checkbox />} label="agree to the all Terms & Conditions" />

                  <div className='form-group'>
                    <Button className='btn-big w-100 btn-blue' onClick={() => { handlesubmit() }}>Sign Up</Button>
                  </div>


                  <div className='form-group mt-2'>


                    <div className='d-flex align-items-center justify-content-center or mt-3 mb-3'>
                      <span className='line'></span>
                      <span className='txt'>or</span>
                      <span className='line'></span>
                    </div>


                    <Button variant="outlined" className='w-100  btn-lg loginwithgoogle btn-big' >
                      <FcGoogle className='' style={{ fontSize: '25px' }} />  <span style={{ marginLeft: "5px" }}>Sign up with google</span>
                    </Button>

                    <Button variant="outlined" className='w-100 btn-lg  loginwithgoogle btn-big' style={{ marginTop: '10px' }}>
                      <FaFacebookF className='' style={{ fontSize: '25px' }} />   <span style={{ marginLeft: "5px" }}> Sign up with Facebook</span>
                    </Button>


                  </div>




                </form>
              </div>





              <div className='Wrapper mt-3 card border footer p-3'>
                <span className='text-center'>
                  Already have an account ?
                  <Link to={'/login'}>Login</Link>
                </span>

              </div>


            </div>
          </div>

        </div>



      </section>
    </>
  )
}

export default Signup
