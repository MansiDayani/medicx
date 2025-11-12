import { Router } from "express";
import SubCategoryProductController from "../controllers/sub_category_products.controller";
const router = Router();

const multer = require("multer");
const path = require("path");

// Set up Multer storage and file handling configuration
const storage = multer.diskStorage({
  destination: (req: any, file: any, callback: any) => {
    callback(null, `src/public/uploads`); // Define the destination folder for uploaded files
  },
  filename: (req: any, file: any, callback: any) => {
    callback(
      null,
      `${file.fieldname}_${Date.now()}${path.extname(file.originalname)}`
    ); // Use the original file name
  },
});

const upload = multer({ storage: storage }).single('image');

router.post(`/`, upload, SubCategoryProductController.addSubCategoryProduct);
router.get(`/`, SubCategoryProductController.getSubCategoryProduct);
router.get(`/:id`, SubCategoryProductController.getSubCategoryProductbyId);
router.delete(`/:id`, SubCategoryProductController.deleteSubCategoryProduct);
router.put(`/:id`,upload, SubCategoryProductController.updateSubCategoryProduct);
router.get(`/sub_categories/:categoryId`, SubCategoryProductController.getCategoryIdToSubCategories);

 
const SubCategoryProductRoutes = router;

export default SubCategoryProductRoutes;
