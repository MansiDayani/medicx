import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      unique: false,
    },
    password: {
      type: String,
    },
    status: {
      type: String,
      required: true,
      enum: ["pending", "active"],
    },
    is_verified: {
      type: Boolean,
    },
  },
  { timestamps: true }
);

const User = mongoose.model("users", userSchema);

export default User;
