import { AxiosResponse } from "axios";
import { IApiResponse } from "../IApis";
import { IContactUsRequestPayload } from "../../@types/apis/IContactUsServices";
import { axiosAuthInstance } from "../axios";

class ContactUsApiServices {
  static contactUs = async (
    values: IContactUsRequestPayload
  ): Promise<AxiosResponse<IApiResponse<any>>> => {
    return await axiosAuthInstance.post("/contact_us", values);
  };
}
export default ContactUsApiServices;
