import { IApiResponse } from "../IApis";
import { axiosCategoryProductInstance } from "../axios";
import { IUpdateCategoryRequestPayload } from "@/app/@types/IProductServices";
import { jsonToForm } from "../helpers";
import { AxiosResponse } from "axios";

export class ProductApiServices {
  static category = async (data: any) => {
    try {
      const res = await axiosCategoryProductInstance({
        method: "post",
        url: "/category",
        data: data,
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      return {
        data: res.data,
        response_code: res?.data?.response_code,
      };
    } catch (err: any) {
      return {
        error: "Something went wrong !",
        data: err?.response,
      };
    }
  };
  static getCategory = async (
    page: number,
    perPage: number
  ): Promise<AxiosResponse<IApiResponse<any>>> => {
    return await axiosCategoryProductInstance.get("/category", {
      params: {
        page,
        perPage,
      },
    });
  };
  static getCategoryById = async (
    categoryId: string
  ): Promise<AxiosResponse<IApiResponse<any>>> => {
    return await axiosCategoryProductInstance.get(`/category/${categoryId}`);
  };
  static updateCategory = async (
    categoryId: string,
    values: IUpdateCategoryRequestPayload
  ): Promise<AxiosResponse<IApiResponse<any>>> => {
    const headers = {
      "Content-Type": "multipart/form-data",
    };

    return await axiosCategoryProductInstance.put(
      `/category/${categoryId}`,
      values,
      {
        headers,
      }
    );
  };

  static deleteCategory = async (
    categoryId: string
  ): Promise<AxiosResponse<IApiResponse<any>>> => {
    return await axiosCategoryProductInstance.delete(`/category/${categoryId}`);
  };
}
