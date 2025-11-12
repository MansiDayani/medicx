import User from "../models/users.model";
import { Request, Response } from "express";
import ResponseCodes from "../utils/ResponseCodes";
import { generateFourDigitOtp } from "../helpers/common";
import nodemailer from "nodemailer";
import Otp from "../models/otps.model";
import jwt, { Secret } from "jsonwebtoken";
import bcrypt from "bcryptjs";
import { validateSignUpUser } from "../validations/users.validation";

class UserController {
  static signInUser = async (req: any, res: Response) => {
    try {
      const { email, password } = req.body;
      const validation = validateSignUpUser(req.body);
      const { error } = validation;

      if (error)
        return res.status(200).send({
          success: false,
          response_code: ResponseCodes.REQUIRED,
          message: error.details[0].message.replace(/"/g, ""),
        });

      const oldUser:any = await User.findOne({
        email: email,
      });

      if (oldUser) {
        if (!bcrypt.compareSync(password, oldUser.password)) {
          return res.status(401).send({
            success: false,
            response_code: ResponseCodes.INVALID_CREDENTIALS,
            accessToken: null,
            message: "Invalid Password!",
          });
        }
        const otpUser: any = await Otp.findOne({
          user: oldUser._id,
        });
        if (!otpUser) {
          const otp = generateFourDigitOtp();
          console.log(otp);

          const userOtp = new Otp({
            user: oldUser._id,
            otp: otp,
          });
          userOtp.save();

          var transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
              user: "skypioneer03@gmail.com",
              pass: "zdfratrvbctxvrfp",
            },
          });

          var mailOptions = {
            from: "skypioneer03@gmail.com",
            to: req?.body?.email,
            subject: "Verification",
            text: `Your verification code is ${otp}`,
          };

          transporter.sendMail(mailOptions, function (error: any, info: any) {
            if (error) {
              console.log(error);
            } else {
              console.log("Email sent: " + info.response);
            }
          });

          const token = jwt.sign(
            {
              user_id: oldUser._id,
              is_verified: false,
            },
            process.env.JWT_TOKEN_SECRET as Secret,
            {
              expiresIn: "7d",
            }
          );
          res.json({
            success: true,
            response_code: ResponseCodes.VERIFICATION_OTP_SENT,
            status: "PENDING",
            message: "Verification OTP has been sent your email.",
            data: {
              user: req.body.email,
              access_token: token,
            },
          });
        } else {
          const delete_otp: any = await Otp.findByIdAndDelete({
            _id: otpUser._id,
          });
          console.log("delete_otp", delete_otp);

          if (delete_otp) {
            const otp = generateFourDigitOtp();
            console.log(otp);

            const userOtp = new Otp({
              user: oldUser._id,
              otp: otp,
            });
            userOtp.save();

            var transporter = nodemailer.createTransport({
              service: "gmail",
              auth: {
                user: "skypioneer03@gmail.com",
                pass: "zdfratrvbctxvrfp",
              },
            });

            var mailOptions = {
              from: "skypioneer03@gmail.com",
              to: req?.body?.email,
              subject: "Verification",
              text: `Your verification code is ${otp}`,
            };

            const token = jwt.sign(
              {
                user_id: oldUser._id,
                is_verified: false,
              },
              process.env.JWT_TOKEN_SECRET as Secret,
              {
                expiresIn: "7d",
              }
            );

            transporter.sendMail(mailOptions, function (error: any, info: any) {
              if (error) {
                console.log(error);
              } else {
                console.log("Email sent: " + info.response);
                res.json({
                  success: true,
                  status: "PENDING",
                  response_code: ResponseCodes.VERIFICATION_OTP_SENT,
                  message: "Verification OTP has been sent your email.",
                  data: {
                    user: req.body.email,
                    access_token: token,
                  },
                });
              }
            });
          } else {
            res.status(201).json({
              message: "Failed to send OTP!",
              ResponseCodes: ResponseCodes.SOMETHING_WENT_WRONG,
              data: req.body.email,
            });
          }
        }
        // return res.status(200).json({
        //   success: false,
        //   response_code: ResponseCodes.EXIST_USER,
        //   data: null,
        //   message:
        //     "User with the provided details is already exists, please try to login",
        // });
      } else {
        const user = new User({
          email: email,
          password: bcrypt.hashSync(password, 10),
          status: "pending",
          is_verified: false,
        });
        await user.save().then(async () => {
          const otp = generateFourDigitOtp();
          console.log("otp", otp);
          const oldotp = await Otp.findOne({
            user: user._id,
          });
          if (oldotp) {
            await Otp.findOneAndDelete({
              user: user._id,
            });
          }
          const userOtp = new Otp({
            user: user._id,
            otp: otp,
          });
          userOtp.save();

          var transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
              user: "skypioneer03@gmail.com",
              pass: "zdfratrvbctxvrfp",
            },
          });

          var mailOptions = {
            from: "skypioneer03@gmail.com",
            to: email, // This is where you specify the recipient's email address
            subject: "Verification",
            text: `Your verification code is ${otp}`,
          };

          transporter.sendMail(mailOptions, function (error: any, info: any) {
            if (error) {
              console.log("Error sending email:", error);
            } else {
              console.log("Email sent: " + info.response);
            }
          });

          const token = jwt.sign(
            {
              user_id: user._id,
              is_verified: false,
            },
            process.env.JWT_TOKEN_SECRET as Secret,
            {
              expiresIn: "7d",
            }
          );

          return res.status(201).json({
            success: true,
            status: "PENDING",
            message: "Verification OTP has been sent to your email",
            response_code: ResponseCodes.VERIFICATION_OTP_SENT,
            data: {
              user: user,
              access_token: token,
            },
          });
        });
      }
      // Create a new questionnaire entry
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

  static signInOtpVarify = async (req: any, res: Response) => {
    try {
      console.log(req.user);
      const user: any = await User.findOne({ _id: req.user.user_id });
      if (!user) {
        return res.status(404).json({
          success: false,
          response_code: ResponseCodes.USER_NOT_FOUND,
          message: "User not Found!",
        });
      }
      let otpUser: any = await Otp.findOne({
        user: req.user.user_id,
      }).populate("user", {
        email: true,
      });
      if (otpUser) {
        if (otpUser.otp == req?.body?.otp) {
          await User.findOneAndUpdate(
            { _id: otpUser.user._id }, // Specify the query here
            {
              status: "active",
              is_verified: true,
            }
          );
          const token = jwt.sign(
            {
              user_id: req.user.user_id,
              is_verified: true,
              role: req.user.role,
            },
            process.env.JWT_TOKEN_SECRET as Secret,
            {
              expiresIn: "7d",
            }
          );
          res.status(201).json({
            success: true,
            response_code: ResponseCodes.VERIFY_SUCCESS,
            data: { otpUser, access_token: token },
            message: "You have been successfully verified",
          });
        } else {
          res.status(200).json({
            success: false,
            response_code: ResponseCodes.OTP_IS_INCORRECT,
            data: null,
            message: "otp is incorrect!",
          });
        }
      } else {
        res.status(201).json({
          success: false,
          response_code: ResponseCodes.VERIFY_FAILED,
          data: null,
          message: "otp is expire, your verification failed!",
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

  static otpResend = async (req: any, res: any) => {
    try {
      const oldUser: any = await User.findOne({
        email: req.body.email,
      });

      if (!oldUser) {
        res.status(404).json({
          success: false,
          message: "User not found!",
          response_code: ResponseCodes.USER_NOT_FOUND,
        });
      }
      const otpUser: any = await Otp.findOne({
        user: oldUser._id,
      });
      console.log("otpUser", otpUser);

      if (!otpUser) {
        const otp = generateFourDigitOtp();
        console.log(otp);

        const userOtp = new Otp({
          user: oldUser._id,
          otp: otp,
        });
        userOtp.save();

        var transporter = nodemailer.createTransport({
          service: "gmail",
          auth: {
            user: "skypioneer03@gmail.com",
            pass: "zdfratrvbctxvrfp",
          },
        });

        var mailOptions = {
          from: "skypioneer03@gmail.com",
          to: req?.body?.email,
          subject: "Verification",
          text: `Your verification code is ${otp}`,
        };

        transporter.sendMail(mailOptions, function (error: any, info: any) {
          if (error) {
            console.log(error);
          } else {
            console.log("Email sent: " + info.response);
          }
        });
        res.json({
          success: true,
          response_code: ResponseCodes.VERIFICATION_OTP_SENT,
          status: "PENDING",
          message: "Verification OTP has been sent your email.",
          data: {
            user: req.body.email,
          },
        });
      } else {
        const delete_otp: any = await Otp.findByIdAndDelete({
          _id: otpUser._id,
        });
        console.log("delete_otp", delete_otp);

        if (delete_otp) {
          const otp = generateFourDigitOtp();
          console.log(otp);

          const userOtp = new Otp({
            user: oldUser._id,
            otp: otp,
          });
          userOtp.save();

          var transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
              user: "skypioneer03@gmail.com",
              pass: "zdfratrvbctxvrfp",
            },
          });

          var mailOptions = {
            from: "skypioneer03@gmail.com",
            to: req?.body?.email,
            subject: "Verification",
            text: `Your verification code is ${otp}`,
          };

          transporter.sendMail(mailOptions, function (error: any, info: any) {
            if (error) {
              console.log(error);
            } else {
              console.log("Email sent: " + info.response);
              res.json({
                success: true,
                status: "PENDING",
                response_code: ResponseCodes.VERIFICATION_OTP_SENT,
                message: "Verification OTP has been sent your email.",
                data: {
                  user: req.body.email,
                },
              });
            }
          });
        } else {
          res.status(201).json({
            message: "Failed to send OTP!",
            ResponseCodes: ResponseCodes.SOMETHING_WENT_WRONG,
            data: req.body.email,
          });
        }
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

  static logOut = async (req: Request, res: Response) => {
    try {
      const id = req.params.id;
      const user = await User.findByIdAndDelete({ _id: id });
      if (user) {
        res.status(201).json({
          success: true,
          response_code: ResponseCodes.LOGOUT,
          status: 1,
          message: "User successfully logout.",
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

export default UserController;
