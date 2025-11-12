import { AxiosResponse } from "axios";
import React from "react";
import { axiosContactInstance } from "../axios";
import { IApiResponse } from "../IApis";

class contactUsApiServices {
  static getContactUs = async (
    page: number,
    perPage: number
  ): Promise<AxiosResponse<IApiResponse<any>>> => {
    return await axiosContactInstance.get("/contact_us", {
      params: {
        page,
        perPage,
      },
    });
  };

  static deleteContactUs = async (
    ContactUsId: string
  ): Promise<AxiosResponse<IApiResponse<any>>> => {
    return await axiosContactInstance.delete(`/contact_us/${ContactUsId}`);
  };
}

export default contactUsApiServices;
