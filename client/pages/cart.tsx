import React, { useEffect, useState } from "react";
import Layout from "../components/layout";
import Link from "next/link";
import CartApiServices from "../helpers/apis/cartApiServices";

const Cart = () => {
  const [cartItems, setCartItems] = useState([]);
  console.log("cartItems");

  const [subtotal, setSubtotal] = useState(0);
  const [itemQuantities, setItemQuantities] = useState({});

  useEffect(() => {
    const fetchCartData = async () => {
      try {
        const token = localStorage.getItem("access_token");
        const response = await CartApiServices.viewCart(token);
        const completedCartItems = response.data.data.filter(
          (item) => item.status === "Pending"
        );
        const initialQuantities = {};
        completedCartItems.forEach((item) => {
          initialQuantities[item._id] = item.quantity;
        });
        setItemQuantities(initialQuantities);

        setCartItems(completedCartItems);
      } catch (error) {
        console.error("Error fetching cart data: ", error);
      }
    };
    fetchCartData();
  }, []);

  const handleCheckout = () => {
    if (cartItems.length > 0) {
      window.location.href = "/checkout";
    } else {
      alert("Add items in cart for checkout");
    }
  };

  const handleIncrement = async (itemId) => {
    try {
      await updateCartItemQuantity(itemId, itemQuantities[itemId] + 1);
      setItemQuantities((prevQuantities) => ({
        ...prevQuantities,
        [itemId]: (prevQuantities[itemId] || 0) + 1,
      }));
    } catch (error) {
      console.error("Error updating cart item quantity: ", error);
    }
  };

  const handleDecrement = async (itemId) => {
    try {
      if (itemQuantities[itemId] > 0) {
        await updateCartItemQuantity(itemId, itemQuantities[itemId] - 1);
        setItemQuantities((prevQuantities) => ({
          ...prevQuantities,
          [itemId]: prevQuantities[itemId] - 1,
        }));
      }
      if (itemQuantities[itemId] === 1) {
        await handleRemoveItem(itemId);
      }
    } catch (error) {
      console.error("Error updating cart item quantity: ", error);
    }
  };

  const calculateSubtotal = (itemId) => {
    const item = cartItems.find((item) => item._id === itemId);
    if (item) {
      return item.subcategory_product_id.price * itemQuantities[itemId];
    }
    return 0;
  };
  const calculateTotalSubtotal = () => {
    return cartItems.reduce((total, item) => {
      return (
        total + item.subcategory_product_id.price * itemQuantities[item._id]
      );
    }, 0);
  };
  useEffect(() => {
    const newSubtotal = calculateTotalSubtotal();
    setSubtotal(newSubtotal);
    localStorage.setItem("cartSubtotal", newSubtotal.toFixed(2));
  }, [cartItems, itemQuantities, calculateTotalSubtotal]);
  const updateCartItemQuantity = async (itemId, quantity) => {
    try {
      await CartApiServices.updateCartItem(
        localStorage.getItem("access_token") || "",
        itemId,
        quantity
      );
    } catch (error) {
      console.error("Error updating cart item quantity: ", error);
    }
  };
  const handleRemoveItem = async (itemId: any) => {
    try {
      await CartApiServices.removeCartItem(
        itemId,
        localStorage.getItem("access_token") || ""
      );
      setCartItems((prevItems) =>
        prevItems.filter((item) => item._id !== itemId)
      );
    } catch (error) {
      console.error("Error removing item from cart: ", error);
    }
  };
  return (
    <Layout>
      <section className="flex items-center bg-white font-poppins dark:bg-gray-700 ">
        <div className="justify-center flex-1 px-4 py-6 mx-auto max-w-7xl lg:py-4 md:px-6">
          <div className="p-8 dark:bg-gray-800">
            <h2 className="mb-8 text-4xl font-bold dark:text-gray-400">
              Your Cart
            </h2>
            {cartItems.length === 0 && (
              <div className="text-lg text-gray-500 dark:text-gray-400 py-6">
                0 Items in your Cart
              </div>
            )}
            <div className="flex flex-wrap -mx-4">
              {cartItems.length > 0 && (
                <div className="w-full px-4 mb-8 xl:w-full xl:mb-0">
                  <div className="flex flex-wrap items-center mb-6 -mx-4 md:mb-8">
                    <div className="w-full md:block hidden px-4 mb-6 md:w-4/6 lg:w-6/12 md:mb-0">
                      <h2 className="font-bold text-gray-500 dark:text-gray-400">
                        Product
                      </h2>
                    </div>

                    <div className="hidden px-4 lg:block lg:w-2/12">
                      <h2 className="font-bold text-gray-500 dark:text-gray-400">
                        Price
                      </h2>
                    </div>
                    <div className="hidden md:block px-4 md:w-1/6 lg:w-2/12 ">
                      <h2 className="font-bold text-gray-500 dark:text-gray-400">
                        Quantity
                      </h2>
                    </div>
                    <div className="hidden md:block px-4 md:w-1/6 lg:w-2/12 ">
                      <h2 className="font-bold text-gray-500 dark:text-gray-400">
                        {" "}
                        Subtotal
                      </h2>
                    </div>
                  </div>
                  <div className="py-4 mb-8 border-t border-b border-gray-200 dark:border-gray-700">
                    {cartItems.map((item) => (
                      <div
                        key={item._id}
                        className="flex flex-wrap items-center mb-6 -mx-4"
                      >
                        <div className="w-full px-4 mb-6 md:w-4/6 lg:w-6/12 md:mb-0">
                          <div className="flex flex-wrap items-center -mx-4">
                            <div className="w-full px-4 mb-3 md:w-1/3">
                              <div className="w-full h-64 md:h-30 lg:h-48">
                                <img
                                  src={item.subcategory_product_id.image}
                                  alt={item.subcategory_product_id.name}
                                  className="object-cover w-full h-full"
                                />
                              </div>
                            </div>
                            <div className="w-2/3 px-4">
                              <p className="text-gray-500 font-bold dark:text-gray-400">
                                {item.subcategory_product_id.title}
                              </p>
                            </div>
                          </div>
                        </div>
                        <div className="hidden px-4 lg:block lg:w-2/12">
                          <p className="text-lg font-bold text-blue-500 dark:text-gray-400">
                            ${item.subcategory_product_id.price}
                          </p>
                        </div>
                        <div className="mt-4 flex justify-between sm:space-y-6 sm:mt-0 sm:block sm:space-x-6">
                          <div className="flex items-center border-gray-100">
                            <button
                              onClick={() => handleDecrement(item._id)}
                              className="cursor-pointer rounded-l bg-gray-100 py-1 px-3.5 duration-100 hover:bg-blue-500 hover:text-blue-50"
                            >
                              <span>-</span>
                            </button>
                            <input
                              className="h-8 w-8 border bg-white text-center text-xs outline-none"
                              value={itemQuantities[item._id] || 0}
                              min="1"
                            />
                            <button
                              onClick={() => handleIncrement(item._id)}
                              className="cursor-pointer rounded-r bg-gray-100 py-1 px-3 duration-100 hover:bg-blue-500 hover:text-blue-50"
                            >
                              <span>+</span>
                            </button>
                          </div>
                        </div>

                        <div className="w-auto px-4 text-right md:w-1/6 lg:w-2/12 ">
                          <p className="text-lg font-bold text-blue-500 dark:text-gray-400">
                            ${calculateSubtotal(item._id)}
                          </p>
                        </div>
                        <button className="hover:text-primary">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="18"
                            height="18"
                            viewBox="0 0 30 30"
                            onClick={() => handleRemoveItem(item._id)}
                          >
                            <path d="M 14.984375 2.4863281 A 1.0001 1.0001 0 0 0 14 3.5 L 14 4 L 8.5 4 A 1.0001 1.0001 0 0 0 7.4863281 5 L 6 5 A 1.0001 1.0001 0 1 0 6 7 L 24 7 A 1.0001 1.0001 0 1 0 24 5 L 22.513672 5 A 1.0001 1.0001 0 0 0 21.5 4 L 16 4 L 16 3.5 A 1.0001 1.0001 0 0 0 14.984375 2.4863281 z M 6 9 L 7.7929688 24.234375 C 7.9109687 25.241375 8.7633438 26 9.7773438 26 L 20.222656 26 C 21.236656 26 22.088031 25.241375 22.207031 24.234375 L 24 9 L 6 9 z"></path>
                          </svg>
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="w-full px-4 xl:w-full">
                <div className="p-6 border border-blue-100 dark:bg-gray-900 dark:border-gray-900 bg-blue-50 md:p-8">
                  <h2 className="mb-8 text-3xl font-bold text-gray-700 dark:text-gray-400">
                    Order Summary
                  </h2>
                  <div className="flex items-center justify-between pb-4 mb-4 border-b border-gray-300 dark:border-gray-700 ">
                    <span className="text-gray-700 dark:text-gray-400">
                      Subtotal
                    </span>
                    <span className="text-xl font-bold text-gray-700 dark:text-gray-400 ">
                      ${calculateTotalSubtotal().toFixed(2)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between pb-4 mb-4 ">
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
                      ${calculateTotalSubtotal().toFixed(2)}
                    </span>
                  </div>
                  <h2 className="text-lg text-gray-500 dark:text-gray-400">
                    We offer:
                  </h2>
                  <div className="flex items-center mb-4 ">
                    <a href="#">
                      <img
                        src="https://i.postimg.cc/g22HQhX0/70599-visa-curved-icon.png"
                        alt=""
                        className="object-cover h-16 mr-2 w-26"
                      />
                    </a>
                    <a href="#">
                      <img
                        src="https://i.postimg.cc/HW38JkkG/38602-mastercard-curved-icon.png"
                        alt=""
                        className="object-cover h-16 mr-2 w-26"
                      />
                    </a>
                    <a href="#">
                      <img
                        src="https://i.postimg.cc/HL57j0V3/38605-paypal-straight-icon.png"
                        alt=""
                        className="object-cover h-16 mr-2 w-26"
                      />
                    </a>
                  </div>
                  <div className="flex items-center justify-between ">
                    <button
                      className="block w-full py-4 font-bold text-center text-gray-100 uppercase bg-blue-500 rounded-md hover:bg-blue-600"
                      onClick={handleCheckout}
                    >
                      Checkout
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Cart;
