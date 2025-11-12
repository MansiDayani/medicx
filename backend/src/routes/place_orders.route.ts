import PlaceOrderController from "../controllers/place_orders.controller";
import { Router } from "express";
import { verifyToken } from "../middleware/auth";
const router = Router();

router.post(`/`,verifyToken, PlaceOrderController.addPlaceOrder);

const PlaceOrderRoutes = router;

export default PlaceOrderRoutes;
