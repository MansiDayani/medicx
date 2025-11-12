import { Request, Response } from "express";
import ResponseCodes from "../utils/ResponseCodes";
import nodemailer from "nodemailer";
import { validateContactUs } from "../validations/users.validation";
import ContactUs from "../models/contact_us.model";

class ContactUsController {
  static addContactUs = async (req: any, res: Response) => {
    try {
      const { first_name, last_name, email, subject, message } = req.body;
      const validation = validateContactUs(req.body);
      const { error } = validation;

      if (error)
        return res.status(200).send({
          success: false,
          response_code: ResponseCodes.REQUIRED,
          message: error.details[0].message.replace(/"/g, ""),
        });

      const contactUs = new ContactUs({
        first_name: first_name,
        last_name: last_name,
        email: email,
        subject: subject,
        message: message,
      });
      await contactUs.save().then(async () => {
        var transporter = nodemailer.createTransport({
          service: "gmail",
          auth: {
            user: "skypioneer03@gmail.com",
            pass: "zdfratrvbctxvrfp",
          },
        });

        var mailOptions = {
          from: `${first_name} ${last_name} <${email}>`,
          to: "skypioneer03@gmail.com",
          subject: "ContactUs",
          text: `${contactUs.message}`,
        };

        transporter.sendMail(mailOptions, function (error: any, info: any) {
          if (error) {
            console.log("Error sending email:", error);
          } else {
            console.log("Email sent: " + info.response);
          }
        });

        return res.status(201).json({
          success: true,
          message: "Mail sent successfully",
          response_code: ResponseCodes.MAIL_SENT,
          data: {
            contactUs,
          },
        });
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

  static getContactUs = async (req: any, res: Response) => {
    try {
      // Pagination parameters
      const page = parseInt(req.query.page) || 1; // Current page, default is 1
      const perPage = parseInt(req.query.perPage) || 5; // Number of records per page

      // Fetch categories
      let query = ContactUs.find();

      // Apply pagination if page and perPage are provided
      if (page && perPage) {
        const skip = (page - 1) * perPage;
        query = query.skip(skip).limit(perPage);
      }

      const getContactUs = await query;

      // const getContactUs = await ContactUs.find();

      if (getContactUs.length == 0) {
        return res.status(200).json({
          success: false,
          count: getContactUs.length,
          message: "No contact found.",
          response_code: ResponseCodes.NOT_FOUND,
        });
      }

      if (page && perPage) {
        return res.status(201).json({
          success: true,
          count: getContactUs.length,
          message: "Contacts get successfully",
          response_code: ResponseCodes.GET_SUCCESS,
          pagination: {
            page,
            perPage,
            total: await ContactUs.countDocuments(), // Total number of categories
          },
          data: getContactUs,
        });
      }

      return res.status(201).json({
        success: true,
        count: getContactUs.length,
        message: "Contacts get successfully",
        response_code: ResponseCodes.GET_SUCCESS,
        data: getContactUs,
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

  static deleteContactUs = async (req: Request, res: Response) => {
    try {
      const id = req.params.id;
      const deleteContactUs = await ContactUs.findByIdAndDelete({ _id: id });
      if (deleteContactUs) {
        res.status(201).json({
          success: true,
          response_code: ResponseCodes.DELETE_SUCCESS,
          status: 1,
          message: "Contact successfully deleted.",
        });
      } else {
        res.status(200).json({
          success: false,
          response_code: ResponseCodes.SOMETHING_WENT_WRONG,
          status: 0,
          message: "something went wrong!",
        });
      }
    } catch (error) {
      res.status(500).json({
        success: false,
        data: null,
        message: "Internal server error",
        errors: error,
      });
      console.log(
        `An error occurred during processing the request. More details: ${error}`
      );
    }
  };
}

export default ContactUsController;
