import React from 'react';
import '../NewsLetter/style.css'
import Button from '@mui/material/Button';
import SendOutlinedIcon from '@mui/icons-material/SendOutlined';

 

  const NewsLetter = () => {
  return (
  <>
  
  <div className='newsLetterBanner1'>
 <SendOutlinedIcon/>

<input type='text' placeholder='Your email address......'/>
<Button className='bg-success'>SUbscribe</Button>

</div>


  
  
  </>
  )
}



export default NewsLetter;