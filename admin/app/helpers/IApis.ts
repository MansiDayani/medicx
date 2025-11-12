export interface IApiResponse<T> {
  subcategory_id: any;
  pagination: any;
  access_token: any;
  success?: any;
  response_code?: any;
  message?: string | string[];
  data?: any;
  error?: any;
  user?: any;
}
