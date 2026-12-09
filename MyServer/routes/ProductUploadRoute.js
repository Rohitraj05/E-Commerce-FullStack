 import express from 'express'
import { addProduct, getproductbyCategory, getproductbyid, getProducts, searchProduct } from '../Controller/ProductController.js';
//  import {addProduct} from '../Controller/ProductController.js';


const ProductUploadRoute=express.Router();

ProductUploadRoute.post('/add-product',addProduct);
ProductUploadRoute.get('/get-product',getProducts);
ProductUploadRoute.post('/get-product-by-id',getproductbyid);
ProductUploadRoute.post('/get-product-by-category',getproductbyCategory);
ProductUploadRoute.post('/search-product',searchProduct);


export default ProductUploadRoute;