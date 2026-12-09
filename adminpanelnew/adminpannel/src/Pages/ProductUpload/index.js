import React, { useEffect, useState } from "react";
import { Button, Link } from "@mui/material";
import MenuItem from "@mui/material/MenuItem";
import Select from "@mui/material/Select";
import Rating from "@mui/material/Rating";
import { FaCloudUploadAlt } from "react-icons/fa";
import toast from "react-hot-toast";
import uploadImage from "../../helper/uploadImage";

const ProductUpload = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [categoryval, setCategoryVal] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [brandval, setBrandVal] = useState("");
  const [regularPrice, setRegularPrice] = useState("");
  const [discountPrice, setDiscountPrice] = useState("");
  const [shippingFee, setShippingFee] = useState("");
  const [ratingValue, setRatingValue] = useState(2);
  const [image, setImage] = useState([]) // State to store the uploaded image
  const [preview, setPreview] = useState(null); // State for image preview

  const handleCategoryChange = (event) => {
    setCategoryVal(event.target.value);
  };

  const handleBrandChange = (event) => {
    setBrandVal(event.target.value);
  };

  const [loading, setLoading] = useState(false)
  const handleImageChange = async (event) => {
    console.log(image)
    setLoading(true)
    const file = event.target.files[0];
    if (file) {
      setPreview(URL.createObjectURL(file)); // Generate preview URL
      const cloudinaryResponse = await uploadImage(file);
      setImage([...image, cloudinaryResponse?.url]);
    }
    setLoading(false);
  };

  const [categories, setCategories] = useState([]);
  const fetchCategories = async () => {
    try {
      const url = process.env.REACT_APP_SERVER;
      const response = await fetch(url + "/api/category/get-all-category");
      const data = await response.json();
      setCategories(data?.data);
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    fetchCategories();
  }, [])


  const handleSubmit = async (event) => {
    event.preventDefault();
    // Validate form fields
    if (!title || !description || !categoryval || !brandval || !regularPrice || !discountPrice || !shippingFee || !image) {
      toast.error("Please fill out all fields and upload an image.");
      return;
    }

    try {
      const response = await fetch(process.env.REACT_APP_SERVER + "/api/product/add-product", {
        method: "POST",
        headers: {
          "content-type": "application/json"
        },
        body: JSON.stringify({
          Title: title,
          Description: description,
          Category: categoryId,
          Rating: ratingValue,
          Brand: brandval,
          RegularPrice: regularPrice,
          DiscountPrice: discountPrice,
          Image: image
        })
      });

      const responseData = await response.json();
      console.log(responseData)
      if (responseData?.success) {
        toast.success(responseData?.message);
        // setBrandVal("")
        // setImage([])
        // setTitle("")

      } else {
        toast.error(responseData?.message)
      }
    } catch (error) {
      toast.error("Something went wrong !")
    }

  };

  return (
    <>
      <div className="right-content w-100 ">
        <div className="card">
          <div className="box1">
            <div className="row">
              <div className="col-md-4">
                <h3>Product Upload</h3>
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


        <form className="form" id="form1" onSubmit={handleSubmit}>
          <div className="row">
            <div className="col-sm-9">
              <div className="card p-4">
                <h5 className="mb-4 head">Basic Information</h5>

                <div className="form-group">
                  <h6>Title</h6>
                  <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} />
                </div>

                <div className="form-group">
                  <h6>Description</h6>
                  <textarea rows={5} cols={10} value={description} onChange={(e) => setDescription(e.target.value)} />
                </div>

                <div className="row">
                  <div className="col">
                    <div className="form-group">
                      <h6>Category</h6>
                      <Select value={categoryval} onChange={handleCategoryChange} displayEmpty className="w-100">
                        <MenuItem value="">
                          <em>None</em>
                        </MenuItem>
                        {
                          categories?.map((category, index) => (
                            <MenuItem value={category?.name} onClick={(e) => setCategoryId(category?._id)}>{category?.name}</MenuItem>

                          ))
                        }
                      </Select>
                    </div>
                  </div>

                  {/* <div className="col">
                    <div className="form-group">
                      <h6>Brand</h6>
                      <Select value={brandval} onChange={handleBrandChange} displayEmpty className="w-100">
                        <MenuItem value="">
                          <em>None</em>
                        </MenuItem>
                        <MenuItem value={10}>Brand A</MenuItem>
                        <MenuItem value={20}>Brand B</MenuItem>
                        <MenuItem value={30}>Brand C</MenuItem>
                      </Select>
                    </div>
                  </div> */}

                  <div className="row">
                    <div className="col">
                      <div className="form-group">
                        <h6>Regular Price</h6>
                        <input
                          type="text"
                          value={regularPrice}
                          onChange={(e) => setRegularPrice(e.target.value)}
                        />
                      </div>
                    </div>

                    <div className="col">
                      <div className="form-group">
                        <h6>Brand</h6>
                        <input
                          type="text"
                          value={brandval}
                          onChange={(e) => setBrandVal(e.target.value)}
                        />
                      </div>
                    </div>
                  </div>




                </div>

                <div className="row">
                  <div className="col">
                    <div className="form-group">
                      <h6>Regular Price</h6>
                      <input
                        type="text"
                        value={regularPrice}
                        onChange={(e) => setRegularPrice(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="col">
                    <div className="form-group">
                      <h6>Discount Price</h6>
                      <input
                        type="text"
                        value={discountPrice}
                        onChange={(e) => setDiscountPrice(e.target.value)}
                      />
                    </div>
                  </div>
                </div>


                <div className="row">
                  <div className="col">
                    <div className="form-group">
                      <h6>Shipping Fee</h6>
                      <input
                        type="text"
                        value={shippingFee}
                        onChange={(e) => setShippingFee(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="col">
                    <div className="form-group">
                      <h6>Rating</h6>
                      <Rating
                        name="simple-controlled"
                        value={ratingValue}
                        onChange={(event, newValue) => {
                          setRatingValue(newValue);
                        }}
                      />
                    </div>
                  </div>
                </div>

                <div className="form-group">
                  <h6>Upload Image</h6>
                  {
                    loading && "Uploading Image...  Please Wait"
                  }
                  <input type="file" accept="image/*" onChange={handleImageChange} />
                  {preview && (
                    <div className="mt-3 d-flex flex-wrap">
                      {/* <img src={preview} alt="Preview" style={{ maxWidth: "200px", maxHeight: "200px" }} /> */}
                      {
                        image?.map((img, key) => (
                          <div>
                            <img src={img} className="img-fluid" style={{ maxWidth: "200px", maxHeight: "200px" }} alt={key} />
                          </div>
                        ))
                      }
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

export default ProductUpload;
