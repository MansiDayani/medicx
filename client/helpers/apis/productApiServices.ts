import { AxiosResponse } from "axios";
import { IApiResponse } from "../IApis";
import { productAuthInstance } from "../axios";

class ProductApiServices {
  static getCategory = async (): Promise<AxiosResponse<IApiResponse<any>>> => {
    return await productAuthInstance.get("/category");
  };
  static getCategoryById = async (
    categoryId: string
  ): Promise<AxiosResponse<IApiResponse<any>>> => {
    return await productAuthInstance.get(`/category/${categoryId}`);
  };
  static getSubCategoryById = async (
    categoryId: string
  ): Promise<AxiosResponse<IApiResponse<any>>> => {
    return await productAuthInstance.get(
      `/sub_category_product/sub_categories/${categoryId}`
    );
  };
  static getProductById = async (
    productId: string
  ): Promise<AxiosResponse<IApiResponse<any>>> => {
    return await productAuthInstance.get(`/sub_category_product/${productId}`);
  };
  static getSubCategoryProductById = async (
    categoryId: string,
    subcategoryId?: string
  ): Promise<AxiosResponse<IApiResponse<any>>> => {
    return await productAuthInstance.get(`/sub_category_product/`, {
      params: {
        categoryId,
        subcategoryId,
      },
    });
  };
}
export default ProductApiServices;
