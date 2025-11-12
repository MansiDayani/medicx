import React, { useState } from "react";
import AuthApiServices from "../../helpers/apis/authenticationApiServices";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useRouter } from "next/router";
import { axiosAuthInstance } from "../../helpers/axios";
const Login = () => {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const handleLogin = async (e: any) => {
    e.preventDefault();
    try {
      setLoading(true);
      const email = e.target.elements.email.value;
      const password = e.target.elements.password.value;
      const values = {
        email: email,
        password: password,
      };
      const res = await AuthApiServices.login(values);
      if (
        res?.data?.success === true &&
        res?.data?.response_code === "VERIFICATION_OTP_SENT"
      ) {
        toast.success(res?.data?.message);
        localStorage.setItem("access_token", res?.data?.data?.access_token);
        localStorage.setItem("user", JSON.stringify(res?.data?.data?.user));
        axiosAuthInstance.defaults.headers.common[
          "Authorization"
        ] = `Bearer ${localStorage.getItem("access_token")}`;
        router.push("/Authentication/email_verification");
      } else if (
        res?.data?.success === false &&
        res?.data?.response_code === "EXIST_USER"
      ) {
        toast.warning(res?.data?.message);
      } else if (
        res?.data?.success === false &&
        res?.data?.response_code === "INVALID_CREDENTIALS"
      ) {
        toast.warning(res?.data?.message);
      } else if (
        res?.data?.success === false &&
        res?.data?.response_code === "REQUIRED"
      ) {
        toast.warning(res?.data?.message);
      } else {
        toast.error(res?.data?.message);
      }
    } catch (error) {
      toast.error(error);
    } finally {
      setLoading(false);
    }
  };
  return (
    <section className="bg-gray-50 dark:bg-gray-900">
      <div className="flex flex-col items-center justify-center px-6 py-8 mx-auto md:h-screen lg:py-0">
        <div className="w-full bg-white rounded-lg shadow dark:border md:mt-0 sm:max-w-md xl:p-0 dark:bg-gray-800 dark:border-gray-700">
          <div className="p-6 space-y-4 md:space-y-6 sm:p-8">
            <h1 className="text-xl font-bold leading-tight tracking-tight text-gray-900 md:text-2xl dark:text-white">
              Sign in to your account
            </h1>
            <form className="space-y-4 md:space-y-6" onSubmit={handleLogin}>
              <div>
                <label
                  htmlFor="email"
                  className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
                >
                  Your email
                </label>
                <input
                  type="email"
                  name="email"
                  id="email"
                  className="bg-gray-50 border border-gray-300 text-gray-900 sm:text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                  placeholder="name@company.com"
                />
              </div>
              <div>
                <label
                  htmlFor="password"
                  className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
                >
                  Password
                </label>
                <input
                  type="password"
                  name="password"
                  id="password"
                  placeholder="••••••••"
                  className="bg-gray-50 border border-gray-300 text-gray-900 sm:text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                />
              </div>
              <div className="pb-5">
                <button
                  type="submit"
                  disabled={loading}
                  className={`w-full text-white bg-blue-600 hover:bg-primary-700 focus:ring-4 focus:outline-none focus:ring-primary-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-primary-600 dark:hover:bg-primary-700 dark:focus:ring-primary-800 ${
                    loading && "opacity-50 cursor-not-allowed"
                  }`}
                >
                  {loading ? (
                    <div className="flex items-center justify-center space-x-2">
                      <div className="animate-spin">
                        <svg
                          className="w-4 h-4 border-t-2 border-white rounded-full"
                          viewBox="0 0 24 24"
                        ></svg>
                      </div>
                    </div>
                  ) : (
                    <span>Sign in</span>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
      <ToastContainer />
    </section>
  );
};
export default Login;
