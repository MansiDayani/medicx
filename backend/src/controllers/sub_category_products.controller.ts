import { Request, Response } from "express";
import ResponseCodes from "../utils/ResponseCodes";
import * as fs from "fs/promises";
import * as path from "path";
import SubCategoryProduct from "../models/sub_category_products.model";
import { validateSubCategoryProduct } from "../validations/users.validation";
import { basename } from "path";
import SubCategory from "../models/sub_categories.model";
import mongoose from "mongoose";

class SubCategoryProductController {
  static addSubCategoryProduct = async (req: any, res: Response) => {
    try {
      const {
        title,
        category_id,
        subcategory_id,
        description,
        price,
        quick_facts,
        status,
      } = req.body;
      const validation = validateSubCategoryProduct(req.body);
      const { error } = validation;

      if (error) {
        return res.status(200).send({
          success: false,
          response_code: ResponseCodes.REQUIRED,
          message: error.details[0].message.replace(/"/g, ""),
        });
      }

      const newSubCategory = new SubCategoryProduct({
        title: title,
        status: status,
        category_id: category_id,
        subcategory_id: subcategory_id,
        description: description,
        price: price,
        quick_facts: quick_facts,
      });

      if (req.file) {
        const imagePath = `${process.env.BASE_URL}/${req.file.filename}`;
        newSubCategory.image = imagePath;
      } else {
        return res.status(200).json({
          success: false,
          response_code: ResponseCodes.REQUIRED,
          message: "File not uploaded",
        });
      }

      const savedSubCategory = await newSubCategory.save();

      res.status(201).json({
        success: true,
        message: "SubCategory Product added successfully.",
        response_code: ResponseCodes.CREATE_SUCCESS,
        data: savedSubCategory,
      });
    } catch (error) {
      console.log(
        `An error occurred during processing the request. More details: ${error}`
      );
      return res.status(500).json({
        success: false,
        data: null,
        message: "Internal server error",
        errors: error,
      });
    }
  };

  static getSubCategoryProduct = async (req: any, res: any) => {
    try {
      if (req?.query?.categoryId && !req?.query?.subcategoryId) {
        const category_id = new mongoose.Types.ObjectId(req?.query?.categoryId);

        const getSubCategoryProducts = await SubCategoryProduct.find({
          category_id: category_id,
        })
          .populate("category_id")
          .populate("subcategory_id");

        if (getSubCategoryProducts.length == 0) {
          return res.status(404).json({
            success: false,
            count: getSubCategoryProducts.length,
            message: "No SubCategoryProduct found.",
            response_code: ResponseCodes.NOT_FOUND,
          });
        }

        return res.status(200).json({
          success: true,
          count: getSubCategoryProducts.length,
          message: "SubCategoryProducts get successfully",
          response_code: ResponseCodes.GET_SUCCESS,
          data: getSubCategoryProducts,
        });
      } else if (req?.query?.categoryId && req?.query?.subcategoryId) {
        
        const id = new mongoose.Types.ObjectId(req?.query?.subcategoryId);
        const category_id = new mongoose.Types.ObjectId(req?.query?.categoryId);

        const getSubCategoryProducts = await SubCategoryProduct.find({
          category_id:category_id,
          subcategory_id: id,
        })
          .populate("category_id")
          .populate("subcategory_id");

        if (getSubCategoryProducts.length == 0) {
          return res.status(404).json({
            success: false,
            count: getSubCategoryProducts.length,
            message: "No SubCategoryProduct found.",
            response_code: ResponseCodes.NOT_FOUND,
          });
        }

        return res.status(200).json({
          success: true,
          count: getSubCategoryProducts.length,
          message: "SubCategoryProducts get successfully",
          response_code: ResponseCodes.GET_SUCCESS,
          data: getSubCategoryProducts,
        });
      } else {
        // Pagination parameters
        const page = parseInt(req?.query?.page) || 1; // Current page, default is 1
        const perPage = parseInt(req?.query?.per_page) || 5; // Number of records per page

        // Fetch categories
        let query = SubCategoryProduct.find()
          .populate("category_id")
          .populate("subcategory_id");

        // Apply pagination if page and perPage are provided
        if (page && perPage) {
          const skip = (page - 1) * perPage;
          query = query.skip(skip).limit(perPage);
        }

        const getSubCategory = await query;

        if (getSubCategory.length == 0) {
          return res.status(200).json({
            success: false,
            count: getSubCategory.length,
            message: "No SubCategory Product found.",
            response_code: ResponseCodes.NOT_FOUND,
          });
        }

        if (page && perPage) {
          return res.status(201).json({
            success: true,
            count: getSubCategory.length,
            message: "SubCategory Product get successfully",
            response_code: ResponseCodes.GET_SUCCESS,
            pagination: {
              page,
              perPage,
              total: await SubCategoryProduct.countDocuments(), // Total number of categories
            },
            data: getSubCategory,
          });
        }

        res.status(201).json({
          success: true,
          count: getSubCategory.length,
          message: "SubCategory Product get successfully",
          response_code: ResponseCodes.GET_SUCCESS,
          data: getSubCategory,
        });
      }
    } catch (error) {
      console.log(
        `An error occurred during processing the request. More details: ${error}`
      );
      return res.status(500).json({
        success: false,
        data: null,
        errors: error,
        message: `Internal Server Error. Unable to retrieve question due to this following errors: ${error}`,
      });
    }
  };

  static getSubCategoryProductbyId = async (req: any, res: any) => {
    try {
      const id = req.params.id;
      const getSubCategory = await SubCategoryProduct.findOne({ _id: id })
        .populate("category_id")
        .populate("subcategory_id");

      if (getSubCategory.length == 0) {
        return res.status(404).json({
          success: false,
          count: getSubCategory.length,
          message: "No SubCategory Product found.",
          response_code: ResponseCodes.NOT_FOUND,
        });
      }

      return res.status(200).json({
        success: true,
        message: "SubCategory Product get successfully",
        response_code: ResponseCodes.GET_SUCCESS,
        data: getSubCategory,
      });
    } catch (error) {
      console.error(
        `An error occurred during processing the request. More details: ${error}`
      );
      return res.status(500).json({
        success: false,
        data: null,
        errors: error,
        message: `Internal Server Error. Unable to retrieve categories due to the following errors: ${error}`,
      });
    }
  };

  static deleteSubCategoryProduct = async (req: Request, res: Response) => {
    try {
      const id = req.params.id;
      const subCategory = await SubCategoryProduct.findByIdAndDelete({
        _id: id,
      });

      // Parse the URL to get the pathname
      const pathname = new URL(subCategory?.image)?.pathname;

      // Use path.basename to get the last part of the pathname (the image name)
      const imageName = path.basename(pathname);
      // Delete old image
      if (imageName) {
        const oldImagePath = path.join(
          __dirname,
          "../public/uploads",
          imageName
        );

        try {
          await fs.unlink(oldImagePath);
        } catch (unlinkError) {
          console.error(`Error deleting old image: ${unlinkError}`);
          return res.status(500).json({
            success: false,
            response_code: ResponseCodes.FILE_DELETE_FAILED,
            status: 0,
            message: `Error deleting the old image`,
          });
        }
      }
      if (subCategory) {
        res.status(201).json({
          success: true,
          response_code: ResponseCodes.DELETE_SUCCESS,
          status: 1,
          message: "SubCategory Product successfully deleted.",
        });
      } else {
        res.status(200).json({
          success: false,
          response_code: ResponseCodes.DELETE_FAILED,
          status: 0,
          message: "something went wrong!",
        });
      }
    } catch (error) {
      res.status(500).json({
        error: `${error}`,
        message: "Internal Server Error",
      });
      throw new Error(
        `Internal Server Error. Unable to delete subject due to this following errors: ${error}`
      );
    }
  };

  static updateSubCategoryProduct = async (req: any, res: Response) => {
    try {
      const id = req.params.id;
      const subCategory = await SubCategoryProduct.findOne({ _id: id });

      if (subCategory && subCategory.image) {
        // Parse the URL to get the pathname
        const pathname = new URL(subCategory.image).pathname;

        // Use path.basename to get the last part of the pathname (the image name)
        const imageName = path.basename(pathname);

        const updatedsubCategory = await SubCategoryProduct.findByIdAndUpdate(
          id,
          {
            title: req?.body?.title,
            category_id: req?.body?.category_id,
            subcategory_id: req?.body?.subcategory_id,
            description: req?.body?.description,
            price: req?.body?.price,
            quick_facts: req?.body?.quick_facts,
            status: req?.body?.status,
          }
        );

        // Delete old image
        if (req.file && imageName) {
          const oldImagePath = path.join(
            __dirname,
            "../public/uploads",
            imageName
          );

          try {
            await fs.unlink(oldImagePath);
          } catch (unlinkError) {
            console.error(`Error deleting old image: ${unlinkError}`);
            return res.status(500).json({
              success: false,
              response_code: ResponseCodes.FILE_DELETE_FAILED,
              status: 0,
              message: `Error deleting the old image`,
            });
          }
        }
        if (req.file) {
          const imagePath = `${process.env.BASE_URL}/${req.file.filename}`;
          updatedsubCategory.image = imagePath;
        }

        const savedCategory = await updatedsubCategory.save();
        res.status(201).json({
          success: true,
          message: "SubCategory updated successfully.",
          response_code: ResponseCodes.UPDATE_SUCCESS,
          data: savedCategory,
        });
      } else {
        res.status(200).json({
          success: false,
          message: "SubCategory Product not found",
          response_code: ResponseCodes.NOT_FOUND,
        });
      }
    } catch (error) {
      res.status(500).json({
        error: `${error}`,
        message: "Internal Server Error",
      });
      throw new Error(
        `Internal Server Error. Unable to delete subject due to this following errors: ${error}`
      );
    }
  };

  static getCategoryIdToSubCategories = async (req: any, res: Response) => {
    try {
      const id = new mongoose.Types.ObjectId(req?.params?.categoryId);

      const getSubCategories = await SubCategory.find({
        category_id: id,
      }).populate("category_id");

      if (getSubCategories.length == 0) {
        return res.status(404).json({
          success: false,
          count: getSubCategories.length,
          message: "No SubCategory found.",
          response_code: ResponseCodes.NOT_FOUND,
        });
      }

      return res.status(200).json({
        success: true,
        count: getSubCategories.length,
        message: "SubCategories get successfully",
        response_code: ResponseCodes.GET_SUCCESS,
        data: getSubCategories,
      });
    } catch (error) {
      console.error(
        `An error occurred during processing the request. More details: ${error}`
      );
      return res.status(500).json({
        success: false,
        data: null,
        errors: error,
        message: `Internal Server Error. Unable to retrieve categories due to the following errors: ${error}`,
      });
    }
  };
}

export default SubCategoryProductController;
