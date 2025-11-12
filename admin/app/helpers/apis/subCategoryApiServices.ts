import { AxiosResponse } from "axios";
import { axiosCategoryProductInstance } from "../axios";
import { IApiResponse } from "../IApis";
import { ICategoryRequestPayload } from "@/app/@types/IProductServices";

class SubCategoryApiServices {
  static addSubCategory = async (
    values: ICategoryRequestPayload
  ): Promise<AxiosResponse<IApiResponse<any>>> => {
    return await axiosCategoryProductInstance.post("sub_category", values);
  };
  static getSubCategoryById = async (
    subCategoryId: string
  ): Promise<AxiosResponse<IApiResponse<any>>> => {
    return await axiosCategoryProductInstance.get(
      `/sub_category/${subCategoryId}`
    );
  };
  static getSubCategory = async (
    page: number,
    perPage: number
  ): Promise<AxiosResponse<IApiResponse<any>>> => {
    return await axiosCategoryProductInstance.get("/sub_category", {
      params: {
        page,
        perPage,
      },
    });
  };
  static deleteSubCategory = async (
    subcategoryId: string
  ): Promise<AxiosResponse<IApiResponse<any>>> => {
    return await axiosCategoryProductInstance.delete(
      `/sub_category/${subcategoryId}`
    );
  };
  static updateSubcategory = async (
    subCategoryId: string,
    values: ICategoryRequestPayload
  ): Promise<AxiosResponse<IApiResponse<any>>> => {
    return await axiosCategoryProductInstance.put(
      `/sub_category/${subCategoryId}`,
      values
    );
  };
}
export default SubCategoryApiServices;
