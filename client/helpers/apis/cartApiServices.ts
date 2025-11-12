import { AxiosResponse } from "axios";
import { IApiResponse } from "../IApis";
import { axiosAuthInstance } from "../axios";
interface IAddCartRequestPayload {
  quantity: number;
  subcategory_product_id: string;
}
interface IPlaceOrderRequestPayload {
  first_name: string;
  last_name: string;
  email: string;
  address: string;
  city: string;
  postcode: string;
  notes: string;
}
class CartApiServices {
  static addToCart = async (
    values: IAddCartRequestPayload,
    token: string
  ): Promise<AxiosResponse<IApiResponse<any>>> => {
    try {
      const headers = {
        Authorization: `Bearer ${token}`,
      };
      const response = await axiosAuthInstance.post("/cart", values, {
        headers,
      });
      return response;
    } catch (error) {
      throw error;
    }
  };
  static viewCart = async (
    token: string
  ): Promise<AxiosResponse<IApiResponse<any>>> => {
    const headers = {
      Authorization: `Bearer ${token}`,
    };
    return await axiosAuthInstance.get(`/cart`, {
      headers,
    });
  };
  static async updateCartItem(token, itemId, quantity) {
    try {
      return await axiosAuthInstance.put(
        `/cart/${itemId}`,
        { quantity },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
    } catch (error) {
      throw error;
    }
  }
  static removeCartItem = async (
    itemId: any,
    token: string
  ): Promise<AxiosResponse<IApiResponse<any>>> => {
    return await axiosAuthInstance.delete(`/cart/${itemId}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  };
  static placeOrderItem = async (
    values: IPlaceOrderRequestPayload,
    token: string
  ): Promise<AxiosResponse<IApiResponse<any>>> => {
    const headers = {
      Authorization: `Bearer ${token}`,
    };
    const response = await axiosAuthInstance.post("/place_order", values, {
      headers,
    });
    return response;
  };
}
export default CartApiServices;
