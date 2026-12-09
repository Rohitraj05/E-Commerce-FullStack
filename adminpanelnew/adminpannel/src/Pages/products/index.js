import React from "react";
import { Link } from '@mui/material';
import DashboardBox from "../Dashboard/Components/dashboardBox";
import FormControl from '@mui/material/FormControl';


import Select from '@mui/material/Select';
import { IoEyeSharp } from "react-icons/io5";
import { FaPen } from "react-icons/fa";
import { RiDeleteBin2Fill } from "react-icons/ri";
import Pagination from '@mui/material/Pagination';
import { Mycontext } from '../../App';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import Button from '@mui/material/Button';
import { Chart } from "react-google-charts";
import { MdOutlineStar } from "react-icons/md";


const Product = () => {


  const [showBy, setshowBy] = React.useState('');
  const [showBysetcatBy, setCatBy] = React.useState('');
  const [showBysetBrandBy, setBrandBy] = React.useState('');



  return (
    <>

      <div className="right-content w-100">
        <div className="card">
          <div className="box1">
            <div className="row">
              <div className="col-md-4">
                <h3>product list</h3>
              </div>



              <div className="col-md-8 d-flex justify-content-center list1">
                <ul className="">

                  <Link className="" style={{ textDecoration: 'none' }}> <li>Home /</li></Link>

                  <Link style={{ textDecoration: 'none' }}> <li>Product/</li></Link>

                  <Link style={{ textDecoration: 'none' }}>  <li>productlist</li></Link>
                </ul>
              </div>
            </div>
          </div>
        </div>


        <div className="cardWrapper d-flex">
          <DashboardBox color={["#1da256", "#48d483"]} />
          <DashboardBox color={["#2c78e5", "#60aff5"]} />
          <DashboardBox color={["#c012e2", "#eb64fe"]} />
        </div>


        {/* card product all item */}




        <div className='card shadow border-0 p-3 mt-4'>
          <h3 className='hd'>Best Selling products </h3>

          <div className='row cardfilter mt-3'>

            {/* showby */}

            <div className='col-md-3'>
              <h4>Show by</h4>

              <FormControl sx={{ m: 1, minWidth: 120 }} size="small">
                <Select
                  value={showBy}
                  labelId="demo-select-small-label"
                  id="demo-select-small"

                  displayEmpty

                  onChange={(e) => setshowBy(e.target.value)}
                  className='w-100'

                // onChange={handleChange}

                >
                  <MenuItem value="">
                    <em>18 row</em>
                  </MenuItem>

                  <MenuItem value={10}>12 row</MenuItem>
                  <MenuItem value={20}>36 row</MenuItem>
                  <MenuItem value={30}>24 row</MenuItem>
                </Select>
              </FormControl>




            </div>


            {/* Category by */}

            <div className='col-md-3'>
              <h4>Category by</h4>


              <FormControl sx={{ m: 1, minWidth: 120 }} size="small">
                <Select


                  value={showBysetcatBy}
                  labelId="demo-select-small-label"
                  id="demo-select-small"
                  displayEmpty

                  onChange={(e) => setCatBy(e.target.value)}
                  className='w-100'

                // onChange={handleChange}

                >
                  <MenuItem value="">
                    <em>Women</em>
                  </MenuItem>

                  <MenuItem value={20}>Kids</MenuItem>
                  <MenuItem value={30}>Mens</MenuItem>
                  <MenuItem value={30}>Accesories</MenuItem>
                </Select>
              </FormControl>


            </div>


            {/* brandby */}


            <div className='col-md-3'>
              <h4>Brand by</h4>


              <FormControl sx={{ m: 1, minWidth: 120 }} size="small">
                <Select


                  value={showBysetBrandBy}
                  labelId="demo-select-small-label"
                  id="demo-select-small"
                  displayEmpty

                  onChange={(e) => setBrandBy(e.target.value)}
                  className='w-100'

                // onChange={handleChange}

                >
                  <MenuItem value="">
                    <em> ecstasy</em>
                  </MenuItem>
                  <MenuItem value={10}>freeland</MenuItem>
                  <MenuItem value={20}>Rongdhonu</MenuItem>

                </Select>
              </FormControl>

            </div>


            {/* search by */}

            <div className='col-md-3'>
              <h4>Search by</h4>


              <FormControl sx={{ m: 1, minWidth: 120 }} size="small">
                <Select


                  value={showBysetBrandBy}
                  labelId="demo-select-small-label"
                  id="demo-select-small"
                  displayEmpty

                  onChange={(e) => setBrandBy(e.target.value)}
                  className='w-100'

                // onChange={handleChange}

                >
                  <MenuItem value="">
                    <em> ecstasy</em>
                  </MenuItem>
                  <MenuItem value={10}>freeland</MenuItem>
                  <MenuItem value={20}>Rongdhonu</MenuItem>

                </Select>
              </FormControl>

            </div>


          </div>



          {/* table */}

          <div className='table-responsive mt-3  '>
            <table className='table table-bordered v-align'>
              <thead className='thead-dark'>
                <tr>
                  <th>UID</th>
                  <th className='' >PRODUCT</th>
                  <th>CAREGORY</th>
                  <th>BRAND</th>
                  <th>PRICE</th>
                  <th>STOCK</th>
                  <th>RATING</th>
                  <th>ORDER</th>
                  <th>SALES</th>
                  <th>ACTION</th>

                </tr>
              </thead>


              <tbody>
                <tr>
                  <td>#1</td>
                  <td>

                    <div className='d-flex productBox align-items-center'>
                      <div className='imgWrapper'>
                        <div className='img'>
                          <img src='https://mironcoder-hotash.netlify.app/images/product/01.webp' className='w-100' />
                        </div>
                      </div>
                      <div className='info'>
                        <h6>Tops and skirt set for Female....</h6>
                        <p>Women's exclusive summer Tops and skirt set for Female Tops and skirt set

                        </p>
                      </div>
                    </div>
                  </td>

                  <td>womans</td>
                  <td> richman</td>
                  <td>
                    <div className='' style={{ width: '70px' }}>
                      <del className='old'> $21.00</del>
                      <span className='new text-danger'> $19.00</span>
                    </div>

                  </td>

                  <td>30</td>
                  <td>

                    <div className='rating d-flex align-items-center'>
                      <MdOutlineStar />
                      <h5>4.9</h5>
                      <p className='pt-3 p-1' style={{ fontSize: '13px', opacity: '0.8' }}>(16)</p>
                    </div>


                  </td>
                  <td>380</td>
                  <td>$38k</td>
                  <td>

                    <div className='actions d-flex align-items-center'>

                      <a href='/product/productdetails'>
                        <Button className='secondary' color='secondary'><IoEyeSharp /></Button>
                      </a>


                      <Button className='success' color='success'><FaPen /></Button>
                      <Button className='error' color='error'><RiDeleteBin2Fill /></Button>
                    </div>

                  </td>
                </tr>



                <tr>
                  <td>#1</td>
                  <td>

                    <div className='d-flex productBox align-items-center'>
                      <div className='imgWrapper'>
                        <div className='img'>
                          <img src='https://mironcoder-hotash.netlify.app/images/product/01.webp' className='w-100' />
                        </div>
                      </div>
                      <div className='info'>
                        <h6>Tops and skirt set for Female....</h6>
                        <p>Women's exclusive summer Tops and skirt set for Female Tops and skirt set

                        </p>
                      </div>
                    </div>
                  </td>

                  <td>womans</td>
                  <td> richman</td>
                  <td>
                    <div className='' style={{ width: '70px' }}>
                      <del className='old'> $21.00</del>
                      <span className='new text-danger'> $19.00</span>
                    </div>

                  </td>

                  <td>30</td>
                  <td>

                    <div className='rating d-flex align-items-center'>
                      <MdOutlineStar />
                      <h5>4.9</h5>
                      <p className='pt-3 p-1' style={{ fontSize: '13px', opacity: '0.8' }}>(16)</p>
                    </div>


                  </td>
                  <td>380</td>
                  <td>$38k</td>
                  <td>
                    <div className='actions d-flex align-items-center'>
                      <Button className='secondary' color='secondary'><IoEyeSharp /></Button>
                      <Button className='success' color='success'><FaPen /></Button>
                      <Button className='error' color='error'><RiDeleteBin2Fill /></Button>
                    </div>
                  </td>
                </tr>




                <tr>
                  <td>#1</td>
                  <td>

                    <div className='d-flex productBox align-items-center'>
                      <div className='imgWrapper'>
                        <div className='img'>
                          <img src='https://mironcoder-hotash.netlify.app/images/product/01.webp' className='w-100' />
                        </div>
                      </div>
                      <div className='info'>
                        <h6>Tops and skirt set for Female....</h6>
                        <p>Women's exclusive summer Tops and skirt set for Female Tops and skirt set

                        </p>
                      </div>
                    </div>
                  </td>

                  <td>womans</td>
                  <td> richman</td>
                  <td>
                    <div className='' style={{ width: '70px' }}>
                      <del className='old'> $21.00</del>
                      <span className='new text-danger'> $19.00</span>
                    </div>

                  </td>

                  <td>30</td>
                  <td>

                    <div className='rating d-flex align-items-center'>
                      <MdOutlineStar />
                      <h5>4.9</h5>
                      <p className='pt-3 p-1' style={{ fontSize: '13px', opacity: '0.8' }}>(16)</p>
                    </div>


                  </td>
                  <td>380</td>
                  <td>$38k</td>
                  <td>
                    <div className='actions d-flex align-items-center'>
                      <Button className='secondary' color='secondary'><IoEyeSharp /></Button>
                      <Button className='success' color='success'><FaPen /></Button>
                      <Button className='error' color='error'><RiDeleteBin2Fill /></Button>
                    </div>
                  </td>
                </tr>





                <tr>
                  <td>#1</td>
                  <td>

                    <div className='d-flex productBox align-items-center'>
                      <div className='imgWrapper'>
                        <div className='img'>
                          <img src='https://mironcoder-hotash.netlify.app/images/product/01.webp' className='w-100' />
                        </div>
                      </div>
                      <div className='info'>
                        <h6>Tops and skirt set for Female....</h6>
                        <p>Women's exclusive summer Tops and skirt set for Female Tops and skirt set

                        </p>
                      </div>
                    </div>
                  </td>

                  <td>womans</td>
                  <td> richman</td>
                  <td>
                    <div className='' style={{ width: '70px' }}>
                      <del className='old'> $21.00</del>
                      <span className='new text-danger'> $19.00</span>
                    </div>

                  </td>

                  <td>30</td>
                  <td>

                    <div className='rating d-flex align-items-center'>
                      <MdOutlineStar />
                      <h5>4.9</h5>
                      <p className='pt-3 p-1' style={{ fontSize: '13px', opacity: '0.8' }}>(16)</p>
                    </div>


                  </td>
                  <td>380</td>
                  <td>$38k</td>
                  <td>
                    <div className='actions d-flex align-items-center'>
                      <Button className='secondary' color='secondary'><IoEyeSharp /></Button>
                      <Button className='success' color='success'><FaPen /></Button>
                      <Button className='error' color='error'><RiDeleteBin2Fill /></Button>
                    </div>
                  </td>
                </tr>





                <tr>
                  <td>#1</td>
                  <td>

                    <div className='d-flex productBox align-items-center'>
                      <div className='imgWrapper'>
                        <div className='img'>
                          <img src='https://mironcoder-hotash.netlify.app/images/product/01.webp' className='w-100' />
                        </div>
                      </div>
                      <div className='info'>
                        <h6>Tops and skirt set for Female....</h6>
                        <p>Women's exclusive summer Tops and skirt set for Female Tops and skirt set

                        </p>
                      </div>
                    </div>
                  </td>

                  <td>womans</td>
                  <td> richman</td>
                  <td>
                    <div className='' style={{ width: '70px' }}>
                      <del className='old'> $21.00</del>
                      <span className='new text-danger'> $19.00</span>
                    </div>

                  </td>

                  <td>30</td>
                  <td>

                    <div className='rating d-flex align-items-center'>
                      <MdOutlineStar />
                      <h5>4.9</h5>
                      <p className='pt-3 p-1' style={{ fontSize: '13px', opacity: '0.8' }}>(16)</p>
                    </div>


                  </td>
                  <td>380</td>
                  <td>$38k</td>
                  <td>
                    <div className='actions d-flex align-items-center'>
                      <Button className='secondary' color='secondary'><IoEyeSharp /></Button>
                      <Button className='success' color='success'><FaPen /></Button>
                      <Button className='error' color='error'><RiDeleteBin2Fill /></Button>
                    </div>
                  </td>
                </tr>




                <tr>
                  <td>#1</td>
                  <td>

                    <div className='d-flex productBox align-items-center'>
                      <div className='imgWrapper'>
                        <div className='img'>
                          <img src='https://mironcoder-hotash.netlify.app/images/product/01.webp' className='w-100' />
                        </div>
                      </div>
                      <div className='info'>
                        <h6>Tops and skirt set for Female....</h6>
                        <p>Women's exclusive summer Tops and skirt set for Female Tops and skirt set

                        </p>
                      </div>
                    </div>
                  </td>

                  <td>womans</td>
                  <td> richman</td>
                  <td>
                    <div className='' style={{ width: '70px' }}>
                      <del className='old'> $21.00</del>
                      <span className='new text-danger'> $19.00</span>
                    </div>

                  </td>

                  <td>30</td>
                  <td>

                    <div className='rating d-flex align-items-center'>
                      <MdOutlineStar />
                      <h5>4.9</h5>
                      <p className='pt-3 p-1' style={{ fontSize: '13px', opacity: '0.8' }}>(16)</p>
                    </div>


                  </td>
                  <td>380</td>
                  <td>$38k</td>
                  <td>
                    <div className='actions d-flex align-items-center'>
                      <Button className='secondary' color='secondary'><IoEyeSharp /></Button>
                      <Button className='success' color='success'><FaPen /></Button>
                      <Button className='error' color='error'><RiDeleteBin2Fill /></Button>
                    </div>
                  </td>
                </tr>




                <tr>
                  <td>#1</td>
                  <td>

                    <div className='d-flex productBox align-items-center'>
                      <div className='imgWrapper'>
                        <div className='img'>
                          <img src='https://mironcoder-hotash.netlify.app/images/product/01.webp' className='w-100' />
                        </div>
                      </div>
                      <div className='info'>
                        <h6>Tops and skirt set for Female....</h6>
                        <p>Women's exclusive summer Tops and skirt set for Female Tops and skirt set

                        </p>
                      </div>
                    </div>
                  </td>

                  <td>womans</td>
                  <td> richman</td>
                  <td>
                    <div className='' style={{ width: '70px' }}>
                      <del className='old'> $21.00</del>
                      <span className='new text-danger'> $19.00</span>
                    </div>

                  </td>

                  <td>30</td>
                  <td>

                    <div className='rating d-flex align-items-center'>
                      <MdOutlineStar />
                      <h5>4.9</h5>
                      <p className='pt-3 p-1' style={{ fontSize: '13px', opacity: '0.8' }}>(16)</p>
                    </div>


                  </td>
                  <td>380</td>
                  <td>$38k</td>
                  <td>
                    <div className='actions d-flex align-items-center'>
                      <Button className='secondary' color='secondary'><IoEyeSharp /></Button>
                      <Button className='success' color='success'><FaPen /></Button>
                      <Button className='error' color='error'><RiDeleteBin2Fill /></Button>
                    </div>
                  </td>
                </tr>




                <tr>
                  <td>#1</td>
                  <td>

                    <div className='d-flex productBox align-items-center'>
                      <div className='imgWrapper'>
                        <div className='img'>
                          <img src='https://mironcoder-hotash.netlify.app/images/product/01.webp' className='w-100' />
                        </div>
                      </div>
                      <div className='info'>
                        <h6>Tops and skirt set for Female....</h6>
                        <p>Women's exclusive summer Tops and skirt set for Female Tops and skirt set

                        </p>
                      </div>
                    </div>
                  </td>

                  <td>womans</td>
                  <td> richman</td>
                  <td>
                    <div className='' style={{ width: '70px' }}>
                      <del className='old'> $21.00</del>
                      <span className='new text-danger'> $19.00</span>
                    </div>

                  </td>

                  <td>30</td>
                  <td>

                    <div className='rating d-flex align-items-center'>
                      <MdOutlineStar />
                      <h5>4.9</h5>
                      <p className='pt-3 p-1' style={{ fontSize: '13px', opacity: '0.8' }}>(16)</p>
                    </div>


                  </td>
                  <td>380</td>
                  <td>$38k</td>
                  <td>
                    <div className='actions d-flex align-items-center'>
                      <Button className='secondary' color='secondary'><IoEyeSharp /></Button>
                      <Button className='success' color='success'><FaPen /></Button>
                      <Button className='error' color='error'><RiDeleteBin2Fill /></Button>
                    </div>
                  </td>
                </tr>


                <tr>
                  <td>#1</td>
                  <td>

                    <div className='d-flex productBox align-items-center'>
                      <div className='imgWrapper'>
                        <div className='img'>
                          <img src='https://mironcoder-hotash.netlify.app/images/product/01.webp' className='w-100' />
                        </div>
                      </div>
                      <div className='info'>
                        <h6>Tops and skirt set for Female....</h6>
                        <p>Women's exclusive summer Tops and skirt set for Female Tops and skirt set

                        </p>
                      </div>
                    </div>
                  </td>

                  <td>womans</td>
                  <td> richman</td>
                  <td>
                    <div className='' style={{ width: '70px' }}>
                      <del className='old'> $21.00</del>
                      <span className='new text-danger'> $19.00</span>
                    </div>

                  </td>

                  <td>30</td>
                  <td>

                    <div className='rating d-flex align-items-center'>
                      <MdOutlineStar />
                      <h5>4.9</h5>
                      <p className='pt-3 p-1' style={{ fontSize: '13px', opacity: '0.8' }}>(16)</p>
                    </div>


                  </td>
                  <td>380</td>
                  <td>$38k</td>
                  <td>
                    <div className='actions d-flex align-items-center'>
                      <Button className='secondary' color='secondary'><IoEyeSharp /></Button>
                      <Button className='success' color='success'><FaPen /></Button>
                      <Button className='error' color='error'><RiDeleteBin2Fill /></Button>
                    </div>
                  </td>
                </tr>




                <tr>
                  <td>#1</td>
                  <td>

                    <div className='d-flex productBox align-items-center'>
                      <div className='imgWrapper'>
                        <div className='img'>
                          <img src='https://mironcoder-hotash.netlify.app/images/product/01.webp' className='w-100' />
                        </div>
                      </div>
                      <div className='info'>
                        <h6>Tops and skirt set for Female....</h6>
                        <p>Women's exclusive summer Tops and skirt set for Female Tops and skirt set

                        </p>
                      </div>
                    </div>
                  </td>

                  <td>womans</td>
                  <td> richman</td>
                  <td>
                    <div className='' style={{ width: '70px' }}>
                      <del className='old'> $21.00</del>
                      <span className='new text-danger'> $19.00</span>
                    </div>

                  </td>

                  <td>30</td>
                  <td>

                    <div className='rating d-flex align-items-center'>
                      <MdOutlineStar />
                      <h5>4.9</h5>
                      <p className='pt-3 p-1' style={{ fontSize: '13px', opacity: '0.8' }}>(16)</p>
                    </div>


                  </td>
                  <td>380</td>
                  <td>$38k</td>
                  <td>
                    <div className='actions d-flex align-items-center'>
                      <Button className='secondary' color='secondary'><IoEyeSharp /></Button>
                      <Button className='success' color='success'><FaPen /></Button>
                      <Button className='error' color='error'><RiDeleteBin2Fill /></Button>
                    </div>
                  </td>
                </tr>




              </tbody>

            </table>

            <div className='d-flex tablefooter'>
              <p>showing <b>12</b> of <b>50</b> results</p>
              <Pagination count={50} color="primary" className='pagination' />
            </div>

          </div>









        </div>






      </div>

    </>
  )
}

export default Product;
