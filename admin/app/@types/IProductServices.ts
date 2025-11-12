export interface ICategoryRequestPayload {
  title: string;
  status: string;
  image: string | ArrayBuffer | null;
}
export interface IUpdateCategoryRequestPayload {
  title: string;
  status: string;
  image: string | ArrayBuffer | null;
  categoryId: string;
}

export interface IUpdateSubCategoryRequestPayload {
  _id: any;
  category_id: any;
  description: string;
  price: string;
  quick_facts: string;
  title: string;
  status: string;
  image: string | ArrayBuffer | null;
}

export interface ICategoryRequestPayload {
  title: string;
  category_id: any;
  status: string;
}
