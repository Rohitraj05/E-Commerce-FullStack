import React, { useState } from "react";
import { Button, Link } from "@mui/material";
import MenuItem from "@mui/material/MenuItem";
import Select from "@mui/material/Select";
import Rating from "@mui/material/Rating";
import { FaCloudUploadAlt } from "react-icons/fa";
import uploadImage from "../../helper/uploadImage";
import { Toast } from "bootstrap";
import toast from "react-hot-toast";

const CategoryUpload = () => {

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [categoryval, setCategoryVal] = useState("");
  const [brandval, setBrandVal] = useState("");
  const [regularPrice, setRegularPrice] = useState("");
  const [discountPrice, setDiscountPrice] = useState("");
  const [shippingFee, setShippingFee] = useState("");
  const [ratingValue, setRatingValue] = useState(2);
  const [image, setImage] = useState(null); // State to store the uploaded image
  const [preview, setPreview] = useState(null); // State for image preview

  const handleCategoryChange = (event) => {
    setCategoryVal(event.target.value);
  };

  const handleBrandChange = (event) => {
    setBrandVal(event.target.value);
  };

  const [categoryName, setCategoryName] = useState("");
  const [categoryImage, setCategoryImage] = useState("");

  const [loading, setLoading] = useState(false);

  const handleImageChange = async (event) => {
    const file = event.target.files[0];
    console.log(file)
    if (file) {
      setImage(file);
      setPreview(URL.createObjectURL(file)); // Generate preview URL
      setLoading(true);
      const clodinaryResponse = await uploadImage(file);
      setLoading(false);
      setCategoryImage(clodinaryResponse?.url);
      console.log("Cloudinary response : ", clodinaryResponse)
    }
  };



  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (!categoryName || !categoryImage) {
        alert("Both fields are required !");
        return;
      }
      console.log(categoryName)
      console.log("category image : ", categoryImage)
      const response = await fetch("http://127.0.0.1:5000/api/category/add-category", {
        method: "POST",
        headers: {
          "content-type": "application/json"
        },
        body: JSON.stringify({
          name: categoryName,
          image: categoryImage
        })
      });

      const responseData = await response.json();
      if (responseData?.success) {
        toast.success(responseData?.message);
      } else {
        toast.error(responseData?.message);
      }
    } catch (error) {
      toast.error("Something went wrong !");
      console.log(error)
    }
  }

  return (
    <>
      <div className="right-content w-100 ">
        <div className="card">
          <div className="box1">
            <div className="row">
              <div className="col-md-4">
                <h3>Category Upload</h3>
              </div>
              <div className="col-md-8 d-flex justify-content-center list1">
                <ul className="">
                  <Link href="/" style={{ textDecoration: "none" }}>
                    <li>Home /</li>
                  </Link>
                  <Link style={{ textDecoration: "none" }}>
                    <li>Product /</li>
                  </Link>
                  <Link style={{ textDecoration: "none" }}>
                    <li>ProductView</li>
                  </Link>
                </ul>
              </div>
            </div>
          </div>
        </div>



        <form className="form" onSubmit={handleSubmit}>
          <div className="row">
            <div className="col-sm-9">
              <div className="card p-4">
                <h5 className="mb-4 head">Basic Information</h5>

                <div className="form-group">
                  <h6>Enter name</h6>
                  <input type="text" value={categoryName} onChange={(e) => setCategoryName(e.target.value)} />
                </div>




                <div className="form-group">
                  <h6>Upload Image</h6>
                  {
                    loading ? "Uploading Image ... please wait !" : ""
                  }
                  <input type="file" accept="image/*" onChange={(e) => handleImageChange(e)} />
                  {preview && (
                    <div className="mt-3">
                      <img src={preview} alt="Preview" style={{ maxWidth: "200px", maxHeight: "200px" }} />
                    </div>
                  )}
                </div>

                <br />
                <Button type="submit" className="btn-lg btn-blue btn-big p-2 fs-5">
                  <FaCloudUploadAlt />
                  <span style={{ marginLeft: "10px" }}>Publish and View</span>
                </Button>
              </div>
            </div>
          </div>
        </form>
      </div>
    </>
  );
};

export default CategoryUpload;
