// Toast.ts
import { toast } from "react-toastify";

export class Toast {
  static toastConfig: any = {
    autoClose: 5000,
    closeOnClick: true,
    position: "bottom-right",
    hideProgressBar: true,
    className: "toast-container",
  };

  static success = (message: string): any => {
    return toast.success(message, this.toastConfig);
  };

  static error = (message: string): any => {
    return toast.error(message, this.toastConfig);
  };

  static warning = (message: string): any => {
    return toast.warning(message, this.toastConfig);
  };
}
