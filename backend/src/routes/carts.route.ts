import CartController from "../controllers/cart.controller";
import { Router } from "express";
import { verifyToken } from "../middleware/auth";

const router = Router();

router.post(`/`, verifyToken, CartController.addCart);
router.get(`/`, verifyToken, CartController.getCart);
router.delete(`/:id`, verifyToken, CartController.deleteCart);
router.put(`/:id`, verifyToken, CartController.updateCart);

const CartRoutes = router;

export default CartRoutes;
