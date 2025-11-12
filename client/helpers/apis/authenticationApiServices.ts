import { AxiosResponse } from "axios";
import {
  ILoginRequestPayload,
  IResendOtpRequestPayload,
  IVerifyEmailRequestPayload,
} from "../../@types/apis/IAuthenticationService";
import { IApiResponse } from "../IApis";
import { axiosAuthInstance } from "../axios";

class AuthApiServices {
  static login = async (
    values: ILoginRequestPayload
  ): Promise<AxiosResponse<IApiResponse<any>>> => {
    return await axiosAuthInstance.post("user/signIn", values);
  };
  static verifyEmail = async (
    values: IVerifyEmailRequestPayload
  ): Promise<AxiosResponse<IApiResponse<any>>> => {
    return await axiosAuthInstance.post("user/signIn/verify-otp", values);
  };
  static resendOtpVerify = async (
    values: IResendOtpRequestPayload
  ): Promise<AxiosResponse<IApiResponse<any>>> => {
    return await axiosAuthInstance.post("user/resend-otp", values);
  };
}
export default AuthApiServices;
