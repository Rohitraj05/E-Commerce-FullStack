import React from "react";
import "../Home/style.css"

import HomeSlider from "../Home/slider/index.js";
import Category from "../../Component/category/index.js";
import Banner from "../../Component/Baners/index.js";
import Product from "../../Component/Product/index.js";
import banner4 from '../../assets/images/leafpic.png';

// import '../slider/style.css'
import Slider from "react-slick";
import TopProduct from "./TopProduct/index.js";
import { useEffect } from "react";
import { useState } from "react";
import { Link } from "react-router-dom";




const Home = () => {

    var settings = {
        dots: false,
        infinite: true,
        speed: 500,
        slidesToShow: 4,
        slidesToScroll: 1,
        fade: false,
        arrows: true,
        autoplay: 3000,
    };
    const [products, setProducts] = useState([]);
    const fetchProducts = async () => {
        try {
            const response = await fetch(process.env.REACT_APP_SERVER + '/api/product/get-product');
            const responseData = await response.json();
            console.log(responseData)
            if (responseData?.success) {
                setProducts(responseData?.data);
            }
        } catch (error) {
            console.log(error);
        }
    }

    useEffect(() => {
        fetchProducts();
    }, [])


    return (

        <>
            <HomeSlider />
            <Category />
            <Banner />



            <section className="homeproducts pt-0">
                <div className="container-fluid">
                    <div className="d-flex align-items-center">
                        <h2 className="hd mb-0 mt-0">Popular products</h2>
                        <ul className="list list-inline filterTab mb-0" style={{ marginLeft: 'auto' }} >
                            <li className="list-inline-item">
                                <a className=" cursor">All</a>

                            </li>

                            <li className="list-inline-item">
                                <a className=" cursor">Milks & Dairys</a>

                            </li>


                            <li className="list-inline-item">
                                <a className=" cursor">coffes & tea</a>

                            </li>

                            <li className="list-inline-item">
                                <a className=" cursor">Pet Foods</a>

                            </li>

                            <li className="list-inline-item">
                                <a className=" cursor">Meats</a>

                            </li>

                            <li className="list-inline-item">
                                <a className=" cursor">vegetables</a>

                            </li>

                            <li className="list-inline-item">
                                <a className=" cursor">fruits</a>

                            </li>
                        </ul>
                    </div>

                    {/* product section */}

                    <div className="row productRow" >
                        {
                            products.map((item, index) => (
                                <Link to={'/productdetails' + `/${item._id}`} className="item text-decoration-none">
                                    <div >
                                        <Product id={item._id} tag="sale" title={item?.Title} description={item?.Description} brand={item?.Brand} discountPrice={item?.DiscountPrice} regularPrice={item?.RegularPrice} rating={item?.Rating} image={item?.Image[0]} />

                                    </div>
                                </Link>
                            ))
                        }

                        {/* <div className="item">
        <Product tag="sale"/>

    </div>


    <div className="item">
        <Product tag="hot"/>

    </div>



    <div className="item">
        <Product tag="new"/>

    </div>



    <div className="item">
        <Product tag="best"/>

    </div>


    <div className="item">
        <Product tag="sale"/>

    </div>

    
    <div className="item">
        <Product  tag="new"/>

    </div>



    <div className="item">
        <Product tag="best"/>

    </div>

    
    <div className="item">
        <Product tag="sale"/>

    </div>



    <div className="item">
        <Product tag="new"/>

    </div>

    <div className="item">
        <Product tag="best"/>

    </div> */}


                    </div>
                </div>

            </section>




            {/* product 2 daiy best sells */}

            <section className="homeproducts homeproduct2 pt-0">
                <div className="container-fluid">
                    <div className="d-flex align-items-center">
                        <h2 className="hd mb-0 mt-0 text-success">Daily Best Sales</h2>
                        <ul className="list list-inline filterTab mb-0" style={{ marginLeft: 'auto' }} >
                            <li className="list-inline-item">
                                <a className=" cursor">Featured</a>

                            </li>

                            <li className="list-inline-item">
                                <a className=" cursor">Popular</a>

                            </li>


                            <li className="list-inline-item">
                                <a className=" cursor">New added</a>

                            </li>


                        </ul>
                    </div>

                    <br></br> <br></br>




                    {/* product section  2*/}


                    <div className="row">
                        <div className="col-md-3 p-3">
                            <img src={banner4} className="w-100" />
                        </div>


                        <div className="col-md-9 p-4">
                            <Slider {...settings} className='ProductSlider'>


                                {
                                    products.map((item, index) => (
                                        <div className="item">
                                            <Product tag="sale" title={item?.Title} description={item?.Description} brand={item?.Brand} discountPrice={item?.DiscountPrice} regularPrice={item?.RegularPrice} rating={item?.Rating} image={item?.Image[0]} />

                                        </div>
                                    ))
                                }


                                {/* <div className="item">
 <Product tag="best"/>
 </div>

 <div className="item">
 <Product tag="new"/>
 </div>

 <div className="item">
 <Product tag="sale"/>
 </div>

 <div className="item">
 <Product tag="hot"/>
 </div>

 <div className="item">
 <Product tag="sale"/>
 </div>

 <div className="item">
 <Product tag="best"/>
 </div>

 <div className="item">
 <Product tag="hot"/>
 </div> */}

                            </Slider>




                        </div>

                    </div>

                </div>

            </section>









            <section className="topProductsSection">
                <div className="container-fluid">
                    <div className="row">
                        <div className="col">
                            <TopProduct title="Top Selling" />

                        </div>


                        <div className="col">
                            <TopProduct title="Trending product" />

                        </div>


                        <div className="col">
                            <TopProduct title="Recently added" />

                        </div>

                        <div className="col">
                            <TopProduct title="Top Rated" />
                        </div>

                    </div>

                </div>

            </section>




            {/* newSlideree */}



        </>
    )
}

export default Home;