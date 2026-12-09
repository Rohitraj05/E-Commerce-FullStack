import React, { useContext, useEffect, useState } from 'react'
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
import './style.css'
import axios from 'axios';
import toast from 'react-hot-toast'
import { useDispatch, useSelector } from 'react-redux';
import { setUser } from '../../features/userSlice';


const Login = () => {
  const navigate = useNavigate();


  const [inputindex, setinputindex] = useState(null);
  const [isShowPassword, setisShowPassword] = useState(false);
  const [email, setemail] = useState('');
  const [password, setpassword] = useState('');
  const user = useSelector(state => state.user);
  if (user.user) {
    navigate("/");
  }

  // const context=useContext(Mycontext)


  // useEffect(()=>{
  //  context.setisHideSiderbarAndHeader(true);
  // },[]);
  const dispatch = useDispatch();
  const handlelogin = async (e) => {
    e.preventDefault()
    try {

      const url = process.env.REACT_APP_SERVER + '/api/user/login';
      const data = {
        email: email,
        password: password
      }

      const resp = await fetch(url, {
        method: "POST",
        headers: {
          "content-type": "application/json"
        },
        body: JSON.stringify(data)
        ,
        credentials: 'include'
      })
      const response = await resp.json();
      console.log(response);
      if (response?.success) {

        toast.success(response?.message)
        dispatch(setUser(response?.data))
        navigate("/")
      } else {
        toast.error(response?.message)
      }


    } catch (error) {
      console.log(error)

    }

  }


  const focousInput = (index) => {
    setinputindex(index);
  }

  return (
    <>
      <img src='https://img.freepik.com/free-vector/realistic-polygonal-background_23-2148921890.jpg' className='backimg' />
      <section className='loginSection'>
        <div className='loginbox text-center'>
          <div className='logo '>
            <img src={''} width={'90px'} />
            <h5 className=''>Login</h5>

          </div>



          <div className='Wrapper mt-3 card border p-4'>
            <form>
              <div className={`form-group mb-3 position-relative ${inputindex === 0 && 'focus'}`}>
                <span className='icon'><MdMarkEmailUnread /></span>
                <input type='text' className='form-control' onChange={(e) => setemail(e.target.value)} placeholder='enter your email... ' onFocus={() => focousInput(0)} onBlur={() => setinputindex(null)} autoFocus />
              </div>


              <div className={`form-group mb-3 position-relative ${inputindex === 1 && 'focus'}`}>
                <span className='icon'> <RiLockPasswordFill /></span>
                <input type={`${isShowPassword === true ? 'text' : 'password'}`} className='form-control' placeholder='enter your password... ' onChange={(e) => { setpassword(e.target.value) }} onFocus={() => focousInput(1)} onBlur={() => setinputindex(null)} />

                <span className='toggleshowpassword' onClick={() => setisShowPassword(!isShowPassword)}>
                  {
                    isShowPassword === true ? <IoEye /> : <IoEyeOff />
                  }

                </span>

              </div>



              <div className='form-group'>
                <Button className='btn-big w-100 btn-blue' onClick={(e) => {
                  handlelogin(e);
                }}>Sign In</Button>
              </div>


              <div className='form-group mt-2'>
                <Link to={'*/forgetpassword'} className='link'>Forget Password</Link>

                <div className='d-flex align-items-center justify-content-center or mt-3 mb-3'>
                  <span className='line'></span>
                  <span className='txt'>or</span>
                  <span className='line'></span>
                </div>


                <Button variant="outlined" className='w-100  btn-lg loginwithgoogle btn-big' >
                  <FcGoogle className='' style={{ fontSize: '25px' }} />  <span style={{ marginLeft: "5px" }}>Sign in with google</span>
                </Button>

                <Button variant="outlined" className='w-100 btn-lg  loginwithgoogle btn-big' style={{ marginTop: '10px' }}>
                  <FaFacebookF className='' style={{ fontSize: '25px' }} />   <span style={{ marginLeft: "5px" }}> Sign in with Facebook</span>
                </Button>


              </div>




            </form>
          </div>





          <div className='Wrapper mt-3 card border footer p-3'>
            <span className='text-center'>
              Don't have an account ?
              <Link to={'/signup'}>Register</Link>
            </span>

          </div>


        </div>

      </section>
    </>
  )
}

export default Login
