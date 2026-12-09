import React from 'react'

 const UserAvtarImgComp = (props) => {
  return (

    <> 
    <div className={`userImg ${props.lg===true && ''}`}>
        <span className="rounded-circle">
          <img src={props.img} alt="User" />
        </span>
      </div>

    </>
  )
}

export default UserAvtarImgComp
