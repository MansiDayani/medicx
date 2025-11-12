import mongoose from "mongoose";
import User from "./users.model";

const placeOrderSchema = new mongoose.Schema(
  {
    user_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: User,
    },
    first_name: {
      type: String,
    },
    last_name: {
      type: String,
    },
    email: {
      type: String,
    },
    address: {
      type: String,
    },
    city: {
      type: String,
    },
    postcode: {
      type: String,
    },
    notes: {
      type: String,
    },
  },
  { timestamps: true }
);

const PlaceOrder = mongoose.model("place_orders", placeOrderSchema);

export default PlaceOrder;
