export type Category = {
  category_id: any;
  _id: any;
  title: string;
  image: number;
  status: string;
};

export type SubCategory = {
  _id: any;
  title: string;
  category_id: any;
  subcategory_id: any;
  description: string;
  price: string;
  quick_facts: string;
  image: string;
  status: string;
};

export type SubCategoryById = {
  data: any;
  _id: any;
  title: string;
  category_id: any;
  description: string;
  price: string;
  quick_facts: string;
  image: string;
  status: string;
};

export type ContactUs = {
  _id: string;
  first_name: string;
  last_name: string;
  email: string;
  message: string;
};
