import Joi from "joi";

export const validateSignUpUser = (data: any) => {
  const schema = Joi.object({
    email: Joi.string().required().trim().max(100),
    password: Joi.string()
      .required()
      .min(8) // Minimum length for a strong password
      .regex(
        /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]+$/
      )
      .message(
        "Password must contain at least one uppercase letter, one lowercase letter, one digit, and one special character."
      ),
  });
  return schema.validate(data);
};

export const validateCategory = (data: any) => {
  const schema = Joi.object({
    title: Joi.string().required().trim().max(100),
    status: Joi.string().required().trim().max(100),
  });
  return schema.validate(data);
};

export const validateSubCategory = (data: any) => {
  const schema = Joi.object({
    title: Joi.string().required().trim().max(100),
    category_id: Joi.string().required().messages({
      'any.required': "Select a category first"
    }),
    status: Joi.string().required().trim().max(12),
  });
  return schema.validate(data);
};

export const validateSubCategoryProduct = (data: any) => {
  const schema = Joi.object({
    title: Joi.string().required().trim().max(100),
    category_id: Joi.string().required().messages({
      'any.required': "Select a category first"
    }),
    subcategory_id: Joi.string().required().messages({
      'any.required': "Select a subcategory first"
    }),
    price: Joi.number().precision(2).positive().required(), // Assuming price is a positive number
    status: Joi.string().required().trim().max(12),
  });
  return schema.validate(data);
};

export const validateContactUs = (data: any) => {
  const schema = Joi.object({
    first_name: Joi.string().required().trim(),
    last_name: Joi.string().required().trim(),
    email: Joi.string().required().trim(),
    message: Joi.string().required().trim(),
  });
  return schema.validate(data);
};

export const validatePlaceOrder = (data: any) => {
  const schema = Joi.object({
    first_name: Joi.string().required().trim(),
    last_name: Joi.string().required().trim(),
    city: Joi.string().required().trim(),
    email: Joi.string().required().trim(),
    address: Joi.string().required().trim(),
    postcode: Joi.string().required().trim(),
    notes: Joi.string().required().trim(),
  });
  return schema.validate(data);
};