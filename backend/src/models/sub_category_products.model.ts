import mongoose from "mongoose";
import Category from "./categories.model";
import SubCategory from "./sub_categories.model";

const subCategoryProductSchema: any = new mongoose.Schema(
  {
    title: {
      type: String,
    },
    category_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: Category,
    },
    subcategory_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: SubCategory,
    },
    description: {
      type: String,
    },
    price: { 
      type: String,
    },
    quick_facts: {
      type: String,
    },
    image: {
      type: String,
    },
    status: {
      type: String,
      enum: ["In_Stock", "Out_of_Stock"],
    },
  },
  { timestamps: true }
);

const SubCategoryProduct = mongoose.model("sub_category_products", subCategoryProductSchema);

export default SubCategoryProduct;
