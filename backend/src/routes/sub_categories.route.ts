import { Router } from "express";
import SubCategoryController from "../controllers/sub_categories.controller";
const router = Router();

router.post(`/`, SubCategoryController.addSubCategory);
router.get(`/`, SubCategoryController.getSubCategory);
router.get(`/:id`, SubCategoryController.getSubCategorybyId);
router.delete(`/:id`, SubCategoryController.deleteSubCategory);
router.put(`/:id`, SubCategoryController.updateSubCategory);
 
const SubCategoryRoutes = router;

export default SubCategoryRoutes;
