export interface ILoginRequestPayload {
  email: string;
  password: string;
}
export interface IVerifyEmailRequestPayload {
  otp: string;
}
export interface IResendOtpRequestPayload {
  email: string;
}
