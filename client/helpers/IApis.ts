export interface IApiResponse<T> {
  access_token: any;
  success?: any;
  response_code?: any;
  message?: string | string[];
  data?: any;
  error?: any;
  user?: any;
  count?: any;
}
