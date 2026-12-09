import React, { useContext } from "react";
import '../Product/style.css';
import Rating from '@mui/material/Rating';
import { Button, Link } from "@mui/material";
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';

import RemoveRedEyeOutlinedIcon from '@mui/icons-material/RemoveRedEyeOutlined';
import FavoriteBorderOutlinedIcon from '@mui/icons-material/FavoriteBorderOutlined';

import CompareArrowsOutlinedIcon from '@mui/icons-material/CompareArrowsOutlined';

import Tooltip from '@mui/material/Tooltip';
import { useSelector } from "react-redux";
import toast from "react-hot-toast";
import Context from "../../Context";



const Product = (props) => {
    const user = useSelector(state => state.user);
    const { fetchCartItems } = useContext(Context);

    const handleAddToCart = async (e, id) => {
        e.preventDefault();
        e.stopPropagation();
        try {
            console.log(id);
            const response = await fetch(process.env.REACT_APP_SERVER + "/api/cart/add-to-cart", {
                method: "POST",
                headers: {
                    "content-type": "application/json"
                },
                body: JSON.stringify({ productId: id }),
                credentials: 'include'
            });
            const responseData = await response.json();
            console.log(responseData);
            if (responseData.success) {
                toast.success(responseData.message);
                fetchCartItems();
            } else {
                toast.error(responseData.message);
            }
        } catch (error) {
            toast.error("Something went wrong !");
            console.log(error)
        }
    }


    return (
        <>


            <div className="ProductThumb">

                {

                    props.tag !== null && props.tag !== undefined &&
                    <span className={`badge ${props.tag}`}>{props.tag}</span>

                }




                <Link >
                    <div className="imgWrapper1">

                        {/* <img src="https://wp.alithemes.com/html/nest/demo/assets/imgs/shop/product-2-2.jpg" className="w-100"/> */}
                        <img src={props?.image} className="w-100" />

                        <div className="overlay1 transition">

                            <ul className="list list-inline mb-0">
                                <li className="list-inline-item">
                                    <Tooltip title="Add to Wishlist" placement="top-start"   >
                                        <a className="cursor">
                                            <FavoriteBorderOutlinedIcon />
                                        </a>
                                    </Tooltip>
                                </li>

                                <li className="list-inline-item">
                                    <Tooltip title="Compare" placement="top-start">
                                        <a className="cursor">
                                            <CompareArrowsOutlinedIcon /></a>
                                    </Tooltip>
                                </li>

                                <li className="list-inline-item">
                                    <Tooltip title="Quick view" placement="top-start">
                                        <a className="cursor">
                                            <RemoveRedEyeOutlinedIcon /></a>
                                    </Tooltip>
                                </li>

                            </ul>
                        </div>

                    </div>
                </Link>





                <div className="info">
                    <span className="d-block CatName">{props?.title} </span>
                    <h4 className="title"><Link>{props?.description}</Link></h4>
                    <Rating name="half-rating-read" defaultValue={3.5} precision={0.5} readOnly />

                    <span className="brand d-block ">By<Link className="">{props?.brand}</Link></span>

                    <div className="d-flex align-items-center mt-3">
                        <div className="d-flex align-items-center">
                            <span className="price">${props?.discountPrice}</span> <span className="oldprice">${props?.regularPrice}</span>
                        </div>

                        <Button className="" style={{ marginLeft: "auto" }} onClick={(e) => handleAddToCart(e, props.id)} ><ShoppingCartOutlinedIcon /> Add</Button>

                    </div>



                </div>




            </div>


        </>
    )
}

export default Product