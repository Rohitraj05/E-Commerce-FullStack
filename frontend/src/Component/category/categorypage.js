import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom';
import Product from '../Product';
import './style.css'
import '../../../src/Component/category/style.css'

const Categorypage = () => {
    const [product, setProduct] = useState([]);
    const params = useParams();
    const getproductbyCategory = async () => {
        try {
            const response = await fetch(process.env.REACT_APP_SERVER + '/api/product/get-product-by-category', {
                method: "POST",
                headers: {
                    "content-type": "application/json"
                },
                body: JSON.stringify({
                    categoryId: params.id
                })
            })

            const responseData = await response.json();
            console.log(responseData)
            if (responseData.success) {
                setProduct(responseData.data);
            } else {
                alert("Something went wrong !")
            }
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        console.log(params.id)
        getproductbyCategory();
    }, [])
    return (
        <>
            <div className='container-fluid'>
                <div className='row'>
                    {
                        product.map((item, index) => (
                            <Link to={'/productdetails' + `/${item._id}`} className="item text-decoration-none col-3">
                                <div >
                                    <Product tag="sale" title={item?.Title} description={item?.Description} brand={item?.Brand} discountPrice={item?.DiscountPrice} regularPrice={item?.RegularPrice} rating={item?.Rating} image={item?.Image[0]} />

                                </div>
                            </Link>
                        ))
                    }

                </div>
            </div>
        </>
    )
}

export default Categorypage
