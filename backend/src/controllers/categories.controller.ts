import { Request, Response } from "express";
import Category from "../models/categories.model";
import ResponseCodes from "../utils/ResponseCodes";
import * as fs from "fs/promises";
import * as path from "path";
import { promisify } from "util";
import { validateCategory } from "../validations/users.validation";

class CategoryController {
  static addCategory = async (req: any, res: Response) => {
    try {
      const { title, status } = req.body;
      const validation = validateCategory(req.body);
      const { error } = validation;

      if (error) {
        return res.status(200).send({
          success: false,
          response_code: ResponseCodes.REQUIRED,
          message: error.details[0].message.replace(/"/g, ""),
        });
      }

      const newCategory = new Category({
        title: title,
        status: status,
      });

      if (req.file) {
        console.log(req.file);
        const imagePath = `${process.env.BASE_URL}/${req.file.filename}`;
        newCategory.image = imagePath;
      } else {
        return res.status(200).json({
          success: false,
          response_code: ResponseCodes.REQUIRED,
          message: "File not uploaded",
        });
      }

      const savedCategory = await newCategory.save();

      res.status(201).json({
        success: true,
        message: "Category added successfully.",
        response_code: ResponseCodes.CREATE_SUCCESS,
        data: savedCategory,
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

  static getCategory = async (req: any, res: any) => {
    try {
      // Pagination parameters
      const page = parseInt(req.query.page); // Current page, default is 1
      const perPage = parseInt(req?.query?.per_page) || 5; // Number of records per page

      // Fetch categories
      let query = Category.find();

      // Apply pagination if page and perPage are provided
      if (page && perPage) {
        const skip = (page - 1) * perPage;
        query = query.skip(skip).limit(perPage);
      }

      const getCategory = await query;

      if (getCategory.length == 0) {
        return res.status(200).json({
          success: false,
          count: getCategory.length,
          message: "No categories found.",
          response_code: ResponseCodes.NOT_FOUND,
        });
      }

      if (page && perPage) {
        return res.status(201).json({
          success: true,
          count: getCategory.length,
          message: "Categories get successfully",
          response_code: ResponseCodes.GET_SUCCESS,
          pagination: {
            page,
            perPage,
            total: await Category.countDocuments(), // Total number of categories
          },
          data: getCategory,
        });
      }

      return res.status(201).json({
        success: true,
        count: getCategory.length,
        message: "Categories get successfully",
        response_code: ResponseCodes.GET_SUCCESS, 
        data: getCategory,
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

  static getCategorybyId = async (req: any, res: any) => {
    try {
      const id = req.params.id;
      const getCategory = await Category.findOne({ _id: id });

      if (getCategory.length == 0) {
        return res.status(404).json({
          success: false,
          count: getCategory.length,
          message: "No categories found.",
          response_code: ResponseCodes.NOT_FOUND,
        });
      }

      return res.status(200).json({
        success: true,
        message: "Categories get successfully",
        response_code: ResponseCodes.GET_SUCCESS,
        data: getCategory,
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

  static deleteCategory = async (req: Request, res: Response) => {
    try {
      const id = req.params.id;
      const category = await Category.findByIdAndDelete({ _id: id });

      // Check if category.image is a valid URL
      if (category?.image) {
        const url = new URL(category.image);

        // Parse the URL to get the pathname
        const pathname = url.pathname;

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
            console.error(`Error deleting the old image: ${unlinkError}`);
            return res.status(500).json({
              success: false,
              response_code: ResponseCodes.FILE_DELETE_FAILED,
              status: 0,
              message: `Error deleting the old image`,
            });
          }
        }
      }

      if (category) {
        res.status(201).json({
          success: true,
          response_code: ResponseCodes.DELETE_SUCCESS,
          status: 1,
          message: "Category successfully deleted.",
        });
      } else {
        res.status(200).json({
          success: false,
          response_code: ResponseCodes.DELETE_FAILED,
          status: 0,
          message: "Something went wrong!",
        });
      }
    } catch (error) {
      res.status(500).json({
        error: `${error}`,
        message: "Internal Server Error",
      });
      throw new Error(
        `Internal Server Error. Unable to delete subject due to the following errors: ${error}`
      );
    }
  };

  static updateCategory = async (req: any, res: Response) => {
    try {
      const id = req.params.id;
      const category = await Category.findOne({ _id: id });

      // Check if category exists and has a valid image URL
      if (category && category.image) {
        // Parse the URL to get the pathname
        const pathname = new URL(category.image).pathname;

        // Use path.basename to get the last part of the pathname (the image name)
        const imageName = path.basename(pathname);

        const { title, status } = req.body;

        const updatedCategory = await Category.findByIdAndUpdate(id, {
          title: title,
          status: status,
        });

        // Delete old image
        if (req.file && imageName) {
          const oldImagePath = path.join(
            __dirname,
            "../public/uploads",
            imageName
          );
          console.log(oldImagePath);

          try {
            await fs.unlink(oldImagePath);
          } catch (unlinkError: any) {
            console.error(`Error deleting old image: ${unlinkError}`);
            return res.status(500).json({
              success: false,
              response_code: ResponseCodes.FILE_DELETE_FAILED,
              status: 0,
              message: `Error deleting the old image`,
            });
          }
        }

        // Update category with new image path if a new file is provided
        if (req.file) {
          const imagePath = `${process.env.BASE_URL}/${req.file.filename}`;
          updatedCategory.image = imagePath;
        }

        const savedCategory = await updatedCategory.save();
        res.status(201).json({
          success: true,
          message: "Category updated successfully.",
          response_code: ResponseCodes.UPDATE_SUCCESS,
          data: savedCategory,
        });
      } else {
        res.status(200).json({
          success: false,
          message: "Category not found.",
          response_code: ResponseCodes.NOT_FOUND,
        });
      }
    } catch (error) {
      res.status(500).json({
        error: `${error}`,
        message: "Internal Server Error",
      });
      throw new Error(
        `Internal Server Error. Unable to update category due to the following errors: ${error}`
      );
    }
  };
}

export default CategoryController;
