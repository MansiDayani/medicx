import React, { useEffect, useRef, useState } from "react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import AuthApiServices from "../../helpers/apis/authenticationApiServices";
import { axiosAuthInstance } from "../../helpers/axios";
import { useRouter } from "next/router";

const EmailVerification: React.FC = () => {
  const router = useRouter();
  const [values, setValues] = useState<Array<string | number>>([]);
  const [otp, setOtp] = useState();
  const inputs = useRef<Array<HTMLInputElement | null>>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (inputs.current[0]) {
      inputs.current[0]!.focus();
    }
  }, []);

  const hasNoValue = (index: number) => {
    if (values[index] || values[index] === 0) return false;
    return true;
  };

  const handleKeyUp = (event: React.KeyboardEvent, index: number) => {
    const target = event.currentTarget as HTMLInputElement;
    if (event.code === "Backspace" && hasNoValue(index)) {
      if (index > 0) inputs.current[index - 1]!.focus();
    } else if (target.value !== "") {
      index < inputs.current.length - 1
        ? inputs.current[index + 1]!.focus()
        : target.blur();
    }
    const newValues = [...values];
    newValues[index] = target.value;
    setValues(newValues);

    if (newValues.every((value) => value || value === 0)) {
      const joinOtp = newValues.join("");
      setOtp(joinOtp as any);
    }
  };

  const handleInput = (event: React.FormEvent<HTMLInputElement>) => {
    const target = event.target as HTMLInputElement;
    if (parseInt(target.value) > 10) {
      target.value = (parseInt(target.value) % 10).toString();
    }
  };
  const handlePaste = (event: React.ClipboardEvent, index: number) => {
    event.preventDefault();
    const clipData = (event.clipboardData?.getData("text") || "")
      .split("")
      .slice(0, 6);
    const newValues = [...values];

    for (let i = index; i < index + clipData.length; i++) {
      if (inputs.current[i] && clipData[i - index]) {
        inputs.current[i]!.value = clipData[i - index];
        newValues[i] = clipData[i - index];
      }
    }

    setValues(newValues);
    const lastInputIndex = Math.min(
      index + clipData.length,
      inputs.current.length - 1
    );
    const lastInput = inputs.current[lastInputIndex];
    if (lastInput) {
      lastInput.focus();
    }
  };

  const handleOtpVerify = async (e: any) => {
    e.preventDefault();
    try {
      setLoading(true);
      const res = await AuthApiServices.verifyEmail({ otp });
      if (res?.data.success && res?.data.response_code === "VERIFY_SUCCESS") {
        toast.success(res?.data?.message);
        localStorage.setItem("access_token", res?.data?.data?.access_token);
        axiosAuthInstance.defaults.headers.common[
          "Authorization"
        ] = `Bearer ${localStorage.getItem("access_token")}`;
        router.push("/");
      } else if (
        res?.data.success === false &&
        res?.data?.response_code === "OTP_IS_INCORRECT"
      ) {
        toast.warning(res?.data?.message);
      } else if (
        res?.data.success === false &&
        res?.data?.response_code === "USER_NOT_FOUND"
      ) {
        toast.error(res?.data?.message);
      } else if (
        res?.data.success === false &&
        res?.data?.response_code === "VERIFY_FAILED"
      ) {
        toast.error(res?.data?.message);
      } else {
        toast.error(res?.data?.message);
      }
    } catch (error: any) {
      toast.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleResendOtpVerify = async (e: any) => {
    e.preventDefault();
    const retrievedUserData = JSON.parse(localStorage.getItem("user") as any);
    try {
      setLoading(true);
      const email = retrievedUserData?.email;
      const res = await AuthApiServices.resendOtpVerify({ email });
      if (
        res?.data.success &&
        res?.data.response_code === "VERIFICATION_OTP_SENT"
      ) {
        toast.success(res?.data?.message);
      } else if (
        res?.data.success === false &&
        res?.data.response_code === "USER_NOT_FOUND"
      ) {
        toast.error(res?.data?.message);
      } else if (
        res?.data.success === false &&
        res?.data.response_code === "SOMETHING_WENT_WRONG"
      ) {
        toast.error(res?.data?.message);
      } else {
        toast.error(res?.data?.message);
      }
      console.log("res", res?.data.success);
    } catch (error: any) {
      toast.success(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-screen flex justify-center items-center">
      <div className="container mx-auto">
        <div className="max-w-sm mx-auto md:max-w-lg">
          <div className="w-full">
            <div className="bg-white h-64 py-3 rounded text-center">
              <h1 className="text-2xl font-bold">OTP Verification</h1>
              <div className="flex flex-col mt-4">
                <span>Enter the OTP you received at</span>
                <span className="font-bold">+91 ******876</span>
              </div>
              <div
                id="otp"
                className="flex flex-row justify-center text-center px-2 mt-5 pb-5"
              >
                <input
                  className="m-2 border h-10 w-10 text-center form-control rounded"
                  ref={(ref) => (inputs.current[0] = ref)}
                  min={0}
                  max={9}
                  step={1}
                  aria-label="first digit"
                  onKeyUp={(e) => handleKeyUp(e, 0)}
                  onInput={handleInput}
                  onPaste={(e) => handlePaste(e, 0)}
                />
                <input
                  className="m-2 border h-10 w-10 text-center form-control rounded"
                  ref={(ref) => (inputs.current[1] = ref)}
                  min={0}
                  max={9}
                  step={1}
                  aria-label="second digit"
                  onKeyUp={(e) => handleKeyUp(e, 1)}
                  onInput={handleInput}
                  onPaste={(e) => handlePaste(e, 1)}
                />
                <input
                  className="m-2 border h-10 w-10 text-center form-control rounded"
                  ref={(ref) => (inputs.current[2] = ref)}
                  min={0}
                  max={9}
                  step={1}
                  aria-label="third digit"
                  onKeyUp={(e) => handleKeyUp(e, 2)}
                  onInput={handleInput}
                  onPaste={(e) => handlePaste(e, 2)}
                />
                <input
                  className="m-2 border h-10 w-10 text-center form-control rounded"
                  ref={(ref) => (inputs.current[3] = ref)}
                  min={0}
                  max={9}
                  step={1}
                  aria-label="fourth digit"
                  onKeyUp={(e) => handleKeyUp(e, 3)}
                  onInput={handleInput}
                  onPaste={(e) => handlePaste(e, 3)}
                />
                <input
                  className="m-2 border h-10 w-10 text-center form-control rounded"
                  ref={(ref) => (inputs.current[4] = ref)}
                  min={0}
                  max={9}
                  step={1}
                  aria-label="fourth digit"
                  onKeyUp={(e) => handleKeyUp(e, 4)}
                  onInput={handleInput}
                  onPaste={(e) => handlePaste(e, 4)}
                />
                <input
                  className="m-2 border h-10 w-10 text-center form-control rounded"
                  ref={(ref) => (inputs.current[5] = ref)}
                  min={0}
                  max={9}
                  step={1}
                  aria-label="fourth digit"
                  onKeyUp={(e) => handleKeyUp(e, 5)}
                  onInput={handleInput}
                  onPaste={(e) => handlePaste(e, 5)}
                />
              </div>
              <button
                onClick={handleOtpVerify}
                disabled={loading}
                type="submit"
                className={`w-80 text-white bg-blue-600 hover:bg-primary-700 focus:ring-4 focus:outline-none focus:ring-primary-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-primary-600 dark:hover:bg-primary-700 dark:focus:ring-primary-800 ${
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
                  <span>Submit</span>
                )}
              </button>
              <div className="flex justify-center text-center mt-5">
                <a className="flex items-center text-blue-700 hover:text-blue-900 cursor-pointer">
                  <span className="font-bold" onClick={handleResendOtpVerify}>
                    Resend OTP
                  </span>
                  <i className="bx bx-caret-right ml-1"></i>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
      <ToastContainer />
    </div>
  );
};

export default EmailVerification;
