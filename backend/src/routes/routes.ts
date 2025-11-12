import { Router } from 'express'
import CartRoutes from './carts.route';
import CategoryRoutes from './categories.route';
import ContactUsRoutes from './contact_us.route';
import PlaceOrderRoutes from './place_orders.route';
import SubCategoryRoutes from './sub_categories.route';
import SubCategoryProductRoutes from './sub_category_products.route';
import userRoutes from "./users.route";
const router = Router()

router.use('/api/user',userRoutes)
router.use('/api/product/category',CategoryRoutes)
router.use('/api/product/sub_category',SubCategoryRoutes)
router.use('/api/product/sub_category_product',SubCategoryProductRoutes)
router.use('/api/contact_us',ContactUsRoutes)
router.use('/api/cart',CartRoutes)
router.use('/api/place_order',PlaceOrderRoutes)


const apiRoutes = router

export default apiRoutes