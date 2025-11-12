import CategoryController from "../controllers/categories.controller";
import { Router } from "express";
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

router.post(`/`, upload, CategoryController.addCategory);
router.get(`/`, CategoryController.getCategory);
router.get(`/:id`, CategoryController.getCategorybyId);
router.delete(`/:id`, CategoryController.deleteCategory);
router.put(`/:id`,upload, CategoryController.updateCategory);


const CategoryRoutes = router;

export default CategoryRoutes;
