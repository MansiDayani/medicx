import { IUpdateSubCategoryRequestPayload } from "@/app/@types/IProductServices";
import { AxiosResponse } from "axios";
import React from "react";
import { axiosCategoryProductInstance } from "../axios";
import { IApiResponse } from "../IApis";

class SubCategoryProductApiServices {
  static getCategory = async (): Promise<AxiosResponse<IApiResponse<any>>> => {
    return await axiosCategoryProductInstance.get("/category");
  };

  static addSubCategoryProduct = async (data: any) => {
    try {
      const res = await axiosCategoryProductInstance({
        method: "post",
        url: "/sub_category_product",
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
        error: "Something went wrong!",
        data: err?.response,
      };
    }
  };

  static getSubCategoryProduct = async (
    page: number,
    perPage: number
  ): Promise<AxiosResponse<IApiResponse<any>>> => {
    return await axiosCategoryProductInstance.get("/sub_category_product", {
      params: {
        page,
        perPage,
      },
    });
  };

  static getIdBySubCategoryProduct = async (
    subCategoryId: string
  ): Promise<AxiosResponse<IApiResponse<any>>> => {
    return await axiosCategoryProductInstance.get(
      `/sub_category_product/${subCategoryId}`
    );
  };

  static deleteSubCategoryProduct = async (
    subCategoryId: string
  ): Promise<AxiosResponse<IApiResponse<any>>> => {
    return await axiosCategoryProductInstance.delete(
      `/sub_category_product/${subCategoryId}`
    );
  };

  static updateSubCategoryProduct = async (
    subCategoryId: string,
    values: IUpdateSubCategoryRequestPayload
  ): Promise<AxiosResponse<IApiResponse<any>>> => {
    const headers = {
      "Content-Type": "multipart/form-data",
    };

    return await axiosCategoryProductInstance.put(
      `/sub_category_product/${subCategoryId}`,
      values,
      {
        headers,
      }
    );
  };
  static getSubCategoryById = async (
    categoryId: string
  ): Promise<AxiosResponse<IApiResponse<any>>> => {
    return await axiosCategoryProductInstance.get(
      `/sub_category_product/sub_categories/${categoryId}`
    );
  };
}

export default SubCategoryProductApiServices;
