import express from 'express'
import { authMiddleware } from '../middleware/jwt.js';
import { addToCart, decreaseCartItem, getCartItems, increaseCartItem, removeCart } from '../Controller/cartController.js';

const cartRouter = express.Router();

cartRouter.post("/add-to-cart",authMiddleware,addToCart);
cartRouter.get("/get-cart-items",authMiddleware,getCartItems);
cartRouter.post("/remove-item",authMiddleware, removeCart);
cartRouter.patch("/increase-quantity",authMiddleware, increaseCartItem);
cartRouter.patch("/decrease-quantity",authMiddleware, decreaseCartItem);

export default cartRouter