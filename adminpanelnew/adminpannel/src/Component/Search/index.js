import React from 'react'
import { IoSearchOutline } from "react-icons/io5";

const SearchBox = () => {
  return (
    <>
<div className='SearchBox position-relative d-flex align-items-center'>
    <IoSearchOutline className='mr-2'/>
      <input type='text' placeholder='Search here..'></input>

</div>


    </>
  )
}

export default SearchBox
