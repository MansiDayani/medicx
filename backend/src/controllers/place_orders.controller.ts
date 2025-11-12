import { Request, Response } from "express";
import ResponseCodes from "../utils/ResponseCodes";
import { validatePlaceOrder } from "../validations/users.validation";
import ContactUs from "../models/contact_us.model";
import Cart from "../models/carts.model";

class PlaceOrderController {
  static addPlaceOrder = async (req: any, res: Response) => {
    try {
      const { first_name, last_name, email, address, city, postcode, notes } =
        req.body;
      const validation = validatePlaceOrder(req.body);
      const { error } = validation;

      if (error)
        return res.status(200).send({
          success: false,
          response_code: ResponseCodes.REQUIRED,
          message: error.details[0].message.replace(/"/g, ""),
        });

      const PlaceOrder = new ContactUs({
        user_id: req.user.user_id,
        first_name: first_name,
        last_name: last_name,
        email: email,
        address: address,
        city: city,
        postcode: postcode,
        notes: notes,
      });
      await PlaceOrder.save();
      // Update carts
      await Cart.updateMany(
        {
          user_id: req.user.user_id,
          status: "Pending",
        },
        { $set: { status: "Completed" } }
      );
      
      return res.status(201).json({
        success: true,
        message: "Order Place successfully",
        response_code: ResponseCodes.CREATE_SUCCESS,
        data: {
          PlaceOrder,
        },
      });
    } catch (error) {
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
}

export default PlaceOrderController;
