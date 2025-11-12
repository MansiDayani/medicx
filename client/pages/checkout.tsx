import React, { useState, useEffect } from "react";
import Layout from "../components/layout";
import Modal from "react-modal";
import CartApiServices from "../helpers/apis/cartApiServices";

const Checkout = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [subTotal, setSubTotal] = useState();

  useEffect(() => {
    const subTotal = localStorage.getItem("cartSubtotal");
    setSubTotal(subTotal as any);
  }, []);
  const handlePlaceOrder = async (e: any) => {
    e.preventDefault();
    const orderPayload = {
      first_name: e.target.elements.firstName.value,
      last_name: e.target.elements.lastName.value,
      email: e.target.elements.email.value,
      address: e.target.elements.address.value,
      city: e.target.elements.city.value,
      postcode: e.target.elements.postcode.value,
      notes: e.target.elements.note.value,
    };
    try {
      const token = localStorage.getItem("access_token");

      const res = await CartApiServices.placeOrderItem(
        orderPayload as any,
        token
      );
      if (res?.data?.success && res?.data?.response_code === "CREATE_SUCCESS") {
        setIsModalOpen(true);
      } else {
        console.log("Something went wrong...");
      }
    } catch (error) {
      console.log("Something went wrong...", error);
    }
  };
  const handlePay = () => {
    setIsModalOpen(false);
    window.location.href = "/";
  };
  return (
    <Layout>
      <div className="container p-12 mx-auto">
        <div className="flex flex-col w-full px-0 mx-auto md:flex-row">
          <div className="flex flex-col md:w-full">
            <h2 className="mb-4 font-bold md:text-xl text-heading ">
              Shipping Address
            </h2>
            <form
              className="justify-center w-full mx-auto"
              onSubmit={handlePlaceOrder}
            >
              <div className="">
                <div className="space-x-0 lg:flex lg:space-x-4">
                  <div className="w-full lg:w-1/2">
                    <label
                      htmlFor="firstName"
                      className="block mb-3 text-sm font-semibold text-gray-500"
                    >
                      First Name
                    </label>
                    <input
                      name="firstName"
                      type="text"
                      placeholder="First Name"
                      required
                      className="w-full px-4 py-3 text-sm border border-gray-300 rounded lg:text-sm focus:outline-none focus:ring-1 focus:ring-blue-600"
                    />
                  </div>
                  <div className="w-full lg:w-1/2 ">
                    <label
                      htmlFor="lastName"
                      className="block mb-3 text-sm font-semibold text-gray-500"
                    >
                      Last Name
                    </label>
                    <input
                      name="lastName"
                      type="text"
                      placeholder="Last Name"
                      required
                      className="w-full px-4 py-3 text-sm border border-gray-300 rounded lg:text-sm focus:outline-none focus:ring-1 focus:ring-blue-600"
                    />
                  </div>
                </div>
                <div className="mt-4">
                  <div className="w-full">
                    <label
                      htmlFor="email"
                      className="block mb-3 text-sm font-semibold text-gray-500"
                    >
                      Email
                    </label>
                    <input
                      name="email"
                      type="text"
                      placeholder="Email"
                      required
                      className="w-full px-4 py-3 text-sm border border-gray-300 rounded lg:text-sm focus:outline-none focus:ring-1 focus:ring-blue-600"
                    />
                  </div>
                </div>
                <div className="mt-4">
                  <div className="w-full">
                    <label
                      htmlFor="address"
                      className="block mb-3 text-sm font-semibold text-gray-500"
                    >
                      Address
                    </label>
                    <textarea
                      className="w-full px-4 py-3 text-xs border border-gray-300 rounded lg:text-sm focus:outline-none focus:ring-1 focus:ring-blue-600"
                      name="address"
                      cols={20}
                      rows={4}
                      placeholder="Address"
                      required
                    ></textarea>
                  </div>
                </div>
                <div className="space-x-0 lg:flex lg:space-x-4">
                  <div className="w-full lg:w-1/2">
                    <label
                      htmlFor="city"
                      className="block mb-3 text-sm font-semibold text-gray-500"
                    >
                      City
                    </label>
                    <input
                      name="city"
                      type="text"
                      placeholder="City"
                      required
                      className="w-full px-4 py-3 text-sm border border-gray-300 rounded lg:text-sm focus:outline-none focus:ring-1 focus:ring-blue-600"
                    />
                  </div>
                  <div className="w-full lg:w-1/2 ">
                    <label
                      htmlFor="postcode"
                      className="block mb-3 text-sm font-semibold text-gray-500"
                    >
                      Postcode
                    </label>
                    <input
                      name="postcode"
                      type="text"
                      placeholder="Post Code"
                      required
                      className="w-full px-4 py-3 text-sm border border-gray-300 rounded lg:text-sm focus:outline-none focus:ring-1 focus:ring-blue-600"
                    />
                  </div>
                </div>
                <div className="relative pt-3 xl:pt-6">
                  <label
                    htmlFor="note"
                    className="block mb-3 text-sm font-semibold text-gray-500"
                  >
                    {" "}
                    Notes (Optional)
                  </label>
                  <textarea
                    name="note"
                    className="flex items-center w-full px-4 py-3 text-sm border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-600"
                    rows={4}
                    required
                    placeholder="Notes for delivery"
                  ></textarea>
                </div>
                <div className="mt-4">
                  <button className="w-full px-6 py-2 text-white uppercase bg-blue-500">
                    Place order
                  </button>
                </div>
                <Modal
                  isOpen={isModalOpen}
                  className="modal"
                  overlayClassName="overlay"
                >
                  <div>
                    <div className="h-full p-6">
                      <div x-show="card">
                        <div className="space-y-4">
                          <div>
                            <label
                              className="block text-sm font-medium mb-1"
                              htmlFor="card-nr"
                            >
                              Card Number{" "}
                              <span className="text-red-500">*</span>
                            </label>
                            <input
                              id="card-nr"
                              className="text-sm text-gray-800 bg-white border rounded leading-5 py-2 px-3 border-gray-200 hover:border-gray-300 focus:border-indigo-300 shadow-sm placeholder-gray-400 focus:ring-0 w-full"
                              type="text"
                              required
                              placeholder="1234 1234 1234 1234"
                            />
                          </div>
                          <div className="flex space-x-4">
                            <div className="flex-1">
                              <label
                                className="block text-sm font-medium mb-1"
                                htmlFor="card-expiry"
                              >
                                Expiry Date{" "}
                                <span className="text-red-500">*</span>
                              </label>
                              <input
                                id="card-expiry"
                                className="text-sm text-gray-800 bg-white border rounded leading-5 py-2 px-3 border-gray-200 hover:border-gray-300 focus:border-indigo-300 shadow-sm placeholder-gray-400 focus:ring-0 w-full"
                                type="text"
                                required
                                placeholder="MM/YY"
                              />
                            </div>
                            <div className="flex-1">
                              <label
                                className="block text-sm font-medium mb-1"
                                htmlFor="card-cvc"
                              >
                                CVC <span className="text-red-500">*</span>
                              </label>
                              <input
                                id="card-cvc"
                                className="text-sm text-gray-800 bg-white border rounded leading-5 py-2 px-3 border-gray-200 hover:border-gray-300 focus:border-indigo-300 shadow-sm placeholder-gray-400 focus:ring-0 w-full"
                                type="text"
                                required
                                placeholder="CVC"
                              />
                            </div>
                          </div>
                          <div>
                            <label
                              className="block text-sm font-medium mb-1"
                              htmlFor="card-name"
                            >
                              Name on Card{" "}
                              <span className="text-red-500">*</span>
                            </label>
                            <input
                              id="card-name"
                              className="text-sm text-gray-800 bg-white border rounded leading-5 py-2 px-3 border-gray-200 hover:border-gray-300 focus:border-indigo-300 shadow-sm placeholder-gray-400 focus:ring-0 w-full"
                              type="text"
                              required
                              placeholder="John Doe"
                            />
                          </div>
                          <div>
                            <label
                              className="block text-sm font-medium mb-1"
                              htmlFor="card-email"
                            >
                              Email <span className="text-red-500">*</span>
                            </label>
                            <input
                              id="card-email"
                              className="text-sm text-gray-800 bg-white border rounded leading-5 py-2 px-3 border-gray-200 hover:border-gray-300 focus:border-indigo-300 shadow-sm placeholder-gray-400 focus:ring-0 w-full"
                              type="email"
                              required
                              placeholder="john@company.com"
                            />
                          </div>
                        </div>
                        <div className="mt-6">
                          <div className="mb-4">
                            <button
                              className="font-medium text-sm inline-flex items-center justify-center px-3 py-2 border border-transparent rounded leading-5 shadow-sm transition duration-150 ease-in-out w-full bg-indigo-500 hover:bg-indigo-600 text-white focus:outline-none focus-visible:ring-2"
                              onClick={handlePay}
                            >
                              Pay ${subTotal}
                            </button>
                          </div>
                          <div className="text-xs text-gray-500 italic text-center">
                            Youll be charged $253, including $48 for VAT in
                            Italy
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </Modal>
              </div>
            </form>
          </div>
          <div className="flex flex-col w-full ml-0 lg:ml-12 lg:w-2/5">
            <div className="pt-12 md:pt-0 2xl:ps-4">
              <h2 className="text-xl font-bold">Your order</h2>
              <div className="w-full xl:w-4/12] pt-10">
                <div className="p-6 border  dark:bg-gray-900 dark:border-gray-900  md:p-8">
                  <div className="flex items-center justify-between pb-4 mb-4 dark:border-gray-700 ">
                    <span className="text-gray-700 dark:text-gray-400">
                      Subtotal
                    </span>
                    <span className="text-xl font-bold text-gray-700 dark:text-gray-400 ">
                      ${subTotal}
                    </span>
                  </div>
                  <div className="flex items-center justify-between pb-4 mb-4  border-b border-gray-300 ">
                    <span className="text-gray-700 dark:text-gray-400 ">
                      Shipping
                    </span>
                    <span className="text-xl font-bold text-gray-700 dark:text-gray-400 ">
                      Free
                    </span>
                  </div>
                  <div className="flex items-center justify-between pb-4 mb-4 ">
                    <span className="text-gray-700 dark:text-gray-400">
                      Order Total
                    </span>
                    <span className="text-xl font-bold text-gray-700 dark:text-gray-400">
                      ${subTotal}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Checkout;
