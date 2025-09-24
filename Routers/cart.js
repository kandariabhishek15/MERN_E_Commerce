import express from "express";
import { addToCart, clearCart, decreaseProudctQty, removeProductFromCart, userCart } from "../Controllers/cart.js";
import { Authenticated } from "../Middleware/auth.js";
const router = express.Router();

//add to cart
router.post('/add',Authenticated,addToCart)

//get user cart
router.get('/user',Authenticated,userCart)

//romove product from cart
router.delete('/remove/:productId',Authenticated,removeProductFromCart)

//clear cart
router.delete("/clear",Authenticated,clearCart)

//decrease items cart
router.post("/--qty",Authenticated,decreaseProudctQty)



export default router