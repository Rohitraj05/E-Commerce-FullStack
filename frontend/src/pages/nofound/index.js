import React from 'react'
import './style.css' 
import notfound from '../../assets/images/page-404.png'
import { Button } from '@mui/material'
import { Link } from 'react-router-dom'

const NoFound= () => {
  return (
    <>
           
             <section className='notfound'>
                          <div className='container-fluid'>
                                    <div className='box'>
                         <img src={notfound}/> <br/><br/>

 <h1>Page Not Found</h1>

 <p>The link you clicked may be broken or the page may have been removed.
 visit the Homepage or Contact us about the problem</p>

 <br/>
 
 <div className='d-flex '>
    <Button><Link to={'/'}>Back to Home page</Link></Button>
 </div>

                                    </div>
                          </div>
             </section>
    </>
  )
}

export default NoFound;
