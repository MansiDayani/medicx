import { Request, Response } from "express";
import ResponseCodes from "../utils/ResponseCodes";
import * as fs from "fs/promises";
import * as path from "path";
import SubCategory from "../models/sub_categories.model";
import { validateSubCategory } from "../validations/users.validation";
import { basename } from "path";

class SubCategoryController {
  static addSubCategory = async (req: any, res: Response) => {
    try {
      const { title, category_id, status } =
        req.body;
      const validation = validateSubCategory(req.body);
      const { error } = validation;

      if (error) {
        return res.status(200).send({
          success: false,
          response_code: ResponseCodes.REQUIRED,
          message: error.details[0].message.replace(/"/g, ""),
        });
      }

      const newSubCategory = new SubCategory({
        title: title,
        status: status,
        category_id: category_id
      });

      const savedSubCategory = await newSubCategory.save();

      res.status(201).json({
        success: true,
        message: "SubCategory added successfully.",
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

  static getSubCategory = async (req: any, res: any) => {
    try {
      // Pagination parameters
      const page = parseInt(req.query.page) || 1; // Current page, default is 1
      const perPage = parseInt(req?.query?.per_page) || 5; // Number of records per page

      // Fetch categories
      let query = SubCategory.find().populate("category_id");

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
          message: "No SubCategory found.",
          response_code: ResponseCodes.NOT_FOUND,
        });
      }

      if (page && perPage) {
        return res.status(201).json({
          success: true,
          count: getSubCategory.length,
          message: "SubCategory get successfully",
          response_code: ResponseCodes.GET_SUCCESS,
          pagination: {
            page,
            perPage,
            total: await SubCategory.countDocuments(), // Total number of categories
          },
          data: getSubCategory,
        });
      }

      res.status(201).json({
        success: true,
        count: getSubCategory.length,
        message: "SubCategory get successfully",
        response_code: ResponseCodes.GET_SUCCESS,
        data: getSubCategory,
      });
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

  static getSubCategorybyId = async (req: any, res: any) => {
    try {
      const id = req.params.id;
      const getSubCategory = await SubCategory.findOne({ _id: id }).populate("category_id");

      if (getSubCategory.length == 0) {
        return res.status(404).json({
          success: false,
          count: getSubCategory.length,
          message: "No SubCategory found.",
          response_code: ResponseCodes.NOT_FOUND,
        });
      }

      return res.status(200).json({
        success: true,
        message: "SubCategory get successfully",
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

  static deleteSubCategory = async (req: Request, res: Response) => {
    try {
      const id = req.params.id;
      const subCategory = await SubCategory.findByIdAndDelete({ _id: id });

      if (subCategory) {
        res.status(201).json({
          success: true,
          response_code: ResponseCodes.DELETE_SUCCESS,
          status: 1,
          message: "SubCategory successfully deleted.",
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

  static updateSubCategory = async (req: any, res: Response) => {
    try {
      const id = req.params.id;
      const subCategory = await SubCategory.findOne({ _id: id });

      if (subCategory) {

        const updatedsubCategory = await SubCategory.findByIdAndUpdate(id, {
          title: req?.body?.title,
          category_id: req?.body?.category_id,
          status: req?.body?.status,
        });

        const savedCategory = await updatedsubCategory.save();
        res.status(201).json({
          success: true,
          message: "SubCategory update successfully.",
          response_code: ResponseCodes.UPDATE_SUCCESS,
          data: savedCategory,
        });
      } else {
        res.status(200).json({
          success: false,
          message: "SubCategory not found",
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
}

export default SubCategoryController;
