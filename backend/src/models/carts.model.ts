import mongoose from "mongoose";
import User from "./users.model";
import SubCategoryProduct from "./sub_category_products.model";

const cartSchema = new mongoose.Schema(
  {
    user_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: User,
    },
    subcategory_product_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: SubCategoryProduct,
    },
    quantity: {
      type: Number,
    },
    status: {
      type: String,
      enum: ["Pending", "Completed"],
    },
  },
  { timestamps: true }
);

const Cart = mongoose.model("carts", cartSchema);

export default Cart;
