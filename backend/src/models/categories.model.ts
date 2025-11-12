import mongoose from "mongoose";

const categoriesSchema: any = new mongoose.Schema(
  {
    title: {
      type: String,
    },
    image: {
      type: String,
    },
    status: {
      type: String,
      enum: ["Active", "Inactive"],
    },
  },
  { timestamps: true }
);

const Category = mongoose.model("categories", categoriesSchema);

export default Category;
