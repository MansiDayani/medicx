import { Request, Response } from "express";
import Cart from "../models/carts.model";
import ResponseCodes from "../utils/ResponseCodes";

class CartController {
  static addCart = async (req: any, res: Response) => {
    try {
      const { subcategory_product_id, quantity } = req.body;

      const cart = new Cart({
        subcategory_product_id: subcategory_product_id,
        quantity: quantity,
        user_id: req.user.user_id,
        status: "Pending",
      });
      await cart.save();

      return res.status(201).json({
        success: true,
        message: "Cart added successfully",
        response_code: ResponseCodes.CREATE_SUCCESS,
        data: {
          cart,
        },
      });
    } catch (error: any) {
      console.log(
        `An error occurred during processing the request. More details: ${error}`
      );
      return res.status(500).json({
        success: false,
        data: null,
        message: "Internal server error",
        errors: error,
      });
    }
  };

  static getCart = async (req: any, res: Response) => {
    try {
      const getCart = await Cart.find({
        user_id: req.user.user_id
      }).populate("subcategory_product_id");

      if (getCart.length == 0) {
        return res.status(200).json({
          success: false,
          count: getCart.length,
          message: "No cart found.",
          response_code: ResponseCodes.NOT_FOUND,
        });
      }

      return res.status(201).json({
        success: true,
        count: getCart.length,
        message: "Carts get successfully",
        response_code: ResponseCodes.GET_SUCCESS,
        data: getCart,
      });
    } catch (error) {
      console.error(
        `An error occurred during processing the request. More details: ${error}`
      );
      return res.status(500).json({
        success: false,
        data: null,
        errors: error,
        message: `Internal Server Error. Unable to retrieve categories due to the following errors: ${error}`,
      });
    }
  };

  static deleteCart = async (req: any, res: Response) => {
    try {
      const id = req.params.id;
      const deleteCart = await Cart.findByIdAndDelete({
        user_id: req.user.user_id,
        _id: id,
      });
      if (deleteCart) {
        res.status(201).json({
          success: true,
          response_code: ResponseCodes.DELETE_SUCCESS,
          status: 1,
          message: "Cart successfully deleted.",
        });
      } else {
        res.status(200).json({
          success: false,
          response_code: ResponseCodes.SOMETHING_WENT_WRONG,
          status: 0,
          message: "Something went wrong!",
        });
      }
    } catch (error) {
      res.status(500).json({
        success: false,
        data: null,
        message: "Internal server error",
        errors: error,
      });
      console.log(
        `An error occurred during processing the request. More details: ${error}`
      );
    }
  };

  static updateCart = async (req: any, res: Response) => {
    try {
      const id = req.params.id;
      const cart = await Cart.findOne({
        user_id: req.user.user_id,
        _id: id,
      });

      // Check if category exists and has a valid image URL
      if (cart) {
        const { quantity, status } = req.body;

        const updatedCategory: any = await Cart.findByIdAndUpdate(id, {
          quantity: quantity,
          status: status,
        });
        await updatedCategory.save();
        res.status(201).json({
          success: true,
          message: "Cart updated successfully.",
          response_code: ResponseCodes.UPDATE_SUCCESS,
        });
      } else {
        res.status(200).json({
          success: false,
          message: "Cart not found.",
          response_code: ResponseCodes.NOT_FOUND,
        });
      }
    } catch (error) {
      res.status(500).json({
        error: `${error}`,
        message: "Internal Server Error",
      });
      throw new Error(
        `Internal Server Error. Unable to update category due to the following errors: ${error}`
      );
    }
  };
}

export default CartController;
