import React, { useState, useEffect } from "react";
import Layout from "../components/layout";
import CartApiServices from "../helpers/apis/cartApiServices";
import Link from "next/link";

const truncateText = (text, maxLength) => {
  if (text.length <= maxLength) {
    return text;
  }
  return text.substr(0, maxLength) + "...";
};

const OrderHistory = () => {
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    const fetchCartData = async () => {
      try {
        const token = localStorage.getItem("access_token");
        const response = await CartApiServices.viewCart(token);
        const completedCartItems = response.data.data.filter(
          (item) => item.status === "Completed"
        );

        setCartItems(completedCartItems);
      } catch (error) {
        console.error("Error fetching cart data: ", error);
      }
    };
    fetchCartData();
  }, []);

  return (
    <Layout>
      <div className="py-4 pl-8">
        <h2 className="mb-8 text-2xl font-Medium dark:text-gray-400 py-6">
          Your Order History
        </h2>
        {cartItems.length === 0 && (
          <div className="text-lg text-gray-500 dark:text-gray-400">
            Unwell? Order medicines at home!
            <br /> Your medicine orders will be displayed here.
          </div>
        )}
        <div className="gap-6 pb-10 flex flex-wrap">
          {cartItems.map((item) => (
            <Link key={item._id} href={`/ProductDetail/?productId=${item._id}`}>
              <div
                key={item._id}
                className="mx-auto w-80 transform overflow-hidden rounded-lg bg-white dark:bg-slate-800 border border-gray"
              >
                <div className="h-72 flex items-center">
                  <img
                    className="w-70 p-8 object-cover object-center"
                    src={item.subcategory_product_id.image}
                    alt="Product Image"
                  />
                </div>
                <div className="p-4 w-full">
                  <h2 className="mb-2 text-lg font-medium dark:text-white text-gray-900">
                    {truncateText(item.subcategory_product_id.title, 20)}
                  </h2>
                  <p className="mb-2 text-base dark:text-gray-300 text-gray-700">
                    {truncateText(item.subcategory_product_id.description, 20)}
                  </p>
                  <div className="flex items-center">
                    <p className="mr-2 text-lg font-semibold text-gray-900 dark:text-white">
                      $
                      {parseFloat(item.subcategory_product_id.price).toFixed(2)}{" "}
                    </p>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
        []
      </div>
    </Layout>
  );
};

export default OrderHistory;
