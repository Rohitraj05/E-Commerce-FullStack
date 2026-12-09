import React from "react";
import Slider from "react-slick";
import "../category/style1.css";
import { useEffect } from "react";
import { useState } from "react";
import { Link } from "react-router-dom";

const Category = () => {
  const categories1 = [
    {
      img: "https://wp.alithemes.com/html/nest/demo/assets/imgs/shop/cat-9.png",
      name: "Apple ",
      items: 26,
      bgColor: "#fffceb",
    },
    {
      img: "https://wp.alithemes.com/html/nest/demo/assets/imgs/shop/cat-13.png",
      name: "Berger",
      items: 18,
      bgColor: "#ecffec",
    },
    {
      img: "https://wp.alithemes.com/html/nest/demo/assets/imgs/shop/cat-3.png",
      name: "Beverages",
      items: 30,
      bgColor: "#ffefea",
    },
    {
      img: "https://wp.alithemes.com/html/nest/demo/assets/imgs/shop/cat-11.png",
      name: "Snacks",
      items: 22,
      bgColor: "#fff3ef",
    },
    {
      img: "https://wp.alithemes.com/html/nest/demo/assets/imgs/shop/cat-12.png",
      name: "Dairy ",
      items: 14,
      bgColor: "#e5f7ff",
    },
    {
      img: "https://wp.alithemes.com/html/nest/demo/assets/imgs/shop/cat-1.png",
      name: "Bakery",
      items: 19,
      bgColor: "#fff4d1",
    },
    {
      img: "https://wp.alithemes.com/html/nest/demo/assets/imgs/shop/cat-2.png",
      name: "Meat",
      items: 24,
      bgColor: "#fbe4ff",
    },
    {
      img: "https://wp.alithemes.com/html/nest/demo/assets/imgs/shop/cat-4.png",
      name: "Seafood",
      items: 10,
      bgColor: "#d1f0ff",
    },
    {
      img: "https://wp.alithemes.com/html/nest/demo/assets/imgs/shop/cat-15.png",
      name: " Food",
      items: 16,
      bgColor: "#eaf7df",
    },
    {
      img: "https://wp.alithemes.com/html/nest/demo/assets/imgs/shop/cat-14.png",
      name: "Condiments",
      items: 21,
      bgColor: "#f7e8ff",
    },
    {
      img: "https://wp.alithemes.com/html/nest/demo/assets/imgs/shop/cat-2.png",
      name: "Meat",
      items: 24,
      bgColor: "#fbe4ff",
    },
    {
      img: "https://wp.alithemes.com/html/nest/demo/assets/imgs/shop/cat-4.png",
      name: "Seafood",
      items: 10,
      bgColor: "#d1f0ff",
    },
    {
      img: "https://wp.alithemes.com/html/nest/demo/assets/imgs/shop/cat-15.png",
      name: " Food",
      items: 16,
      bgColor: "#eaf7df",
    },
    {
      img: "https://wp.alithemes.com/html/nest/demo/assets/imgs/shop/cat-14.png",
      name: "Condiments",
      items: 21,
      bgColor: "#f7e8ff",
    },
  ];


  const sliderSettings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 8,
    slidesToScroll: 1,
    arrows: true,
    autoplay: 2000,
    centerMode: true,

    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };

  const [categories, setCategories] = useState([]);

  const fetchCategories = async () => {
    try {
      const response = await fetch("http://127.0.0.1:5000/api/category/get-all-category");
      const data = await response.json();
      console.log(data);
      setCategories(data?.data);
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    fetchCategories();
  }, [])

  return (
    <div className="CatSliderSection">
      <div className="container-fluid">
        <h2 className="hd">Featured Categories</h2>
        <Slider {...sliderSettings} className="Cat_slider_Main" id="Cat_slider_main">
          {categories?.map((category, index) => (
            <Link to={"/categories" + `/${category?._id}`} className="item text-decoration-none" key={index} >
              <div className="info" style={{ backgroundColor: "#ecffec" }} >
                <img src={category.image} className="img-fluid" alt={category.name} />
                <h5>{category.name}</h5>
                <p>{category.items} items</p>
              </div>
            </Link>
          ))}
        </Slider>
      </div>
    </div>
  );  
};

export default Category;
