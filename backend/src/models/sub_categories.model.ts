import mongoose from "mongoose";
import Category from "./categories.model";

const subCategorySchema: any = new mongoose.Schema(
  {
    title: {
      type: String,
    },
    category_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: Category,
    },
    status: {
      type: String,
      enum: ["Active", "Inactive"],
    },
  },
  { timestamps: true }
);

const SubCategory = mongoose.model("sub_categories", subCategorySchema);

export default SubCategory;
