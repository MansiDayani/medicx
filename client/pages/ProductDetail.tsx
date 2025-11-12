import React, { useState, useEffect } from "react";
import Layout from "../components/layout";
import { productAuthInstance } from "../helpers/axios";
import ProductApiServices from "../helpers/apis/productApiServices";
import CartApiServices from "../helpers/apis/cartApiServices";
interface ProductDetails {
  _id: string;
  title: string;
  description: string;
  image: string;
  price: string;
  status: string;
  quick_facts: string;
}
const ProductDetail = () => {
  const [idParam, setIdParam] = useState("");
  const [productDetails, setProductDetails] = useState<ProductDetails | null>(
    null
  );
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("access_token");
    if (token) {
      setIsLoggedIn(true);
    }
  }, []);

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const idValue = urlParams.get("productId");
    setIdParam(idValue as any);

    const fetchProductDetails = async () => {
      try {
        if (idValue) {
          const response = await ProductApiServices.getProductById(idValue);
          setProductDetails(response?.data?.data);
        }
      } catch (error) {
        console.error("Error fetching product details:", error);
      }
    };

    fetchProductDetails();
  }, [idParam]);

  const handleAddToCart = async (productId: any) => {
    if (!isLoggedIn) {
      alert("Please login first, If you have to add product into cart");
      return;
    }
    window.location.href = "/cart";

    try {
      const response = await CartApiServices.addToCart(
        {
          quantity: 1,
          subcategory_product_id: productId,
        },
        localStorage.getItem("access_token") || ""
      );
      if (!response?.data?.success === true) {
        console.error("Error In Add to Cart Item");
      }
    } catch (error) {
      console.error("Error In Add to Cart Item: ", error);
    }
  };
  return (
    <Layout>
      {productDetails && (
        <div>
          <section className="pt-10 font-poppins dark:bg-gray-800">
            <div className="max-w-6xl px-4 mx-auto">
              <div className="flex flex-wrap mb-24 -mx-4">
                <div className="w-full px-4 mb-8 md:w-1/2 md:mb-0">
                  <div className="sticky top-0 overflow-hidden">
                    <div className="relative mb-6 lg:mb-10">
                      <img
                        src={productDetails.image}
                        alt={productDetails.title}
                        className="object-contain w-full lg:h-full border border-gray-500"
                      />
                    </div>
                  </div>
                </div>
                <div className="w-full px-4 md:w-1/2">
                  <div className="lg:pl-20">
                    <div className="mb-6">
                      <h2 className="max-w-xl mt-6 mb-6 text-xl font-semibold leading-loose tracking-wide text-gray-700 md:text-2xl dark:text-gray-300">
                        {productDetails?.title}
                      </h2>
                      <p className="max-w-md mb-8 text-gray-700 dark:text-gray-400">
                        {productDetails?.description}
                      </p>
                      <p className="inline-block text-2xl font-semibold text-gray-700 dark:text-gray-400">
                        <span>$ {productDetails?.price}</span>
                      </p>
                    </div>
                    <div className="py-6 mb-6 border-t border-b border-gray-200 dark:border-gray-700">
                      <span className="text-base text-gray-600 dark:text-gray-400">
                        {productDetails?.status === "In_Stock"
                          ? "In Stock"
                          : ""}
                      </span>
                      <p className="mt-2 text-sm text-blue-500 dark:text-blue-200">
                        <span className="text-gray-600 dark:text-gray-400">
                          Most customers receive within 3-31 days.
                        </span>
                      </p>
                    </div>
                    <div className="mb-6"></div>
                    <div className="flex gap-4 mb-6 cursor-pointer">
                      <a
                        onClick={() => handleAddToCart(productDetails._id)}
                        className="flex items-center justify-center w-full px-4 py-3 text-center text-gray-100 bg-slate-900 border border-transparent dark:border-gray-700 dark:text-gray-400 dark:bg-gray-700 dark:hover:bg-gray-900"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="mr-2 h-6 w-6"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth="2"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                          />
                        </svg>
                        Add to cart
                      </a>
                    </div>
                  </div>
                </div>
                <div className="pl-4">
                  <div className="text-xl font-semibold">Quick facts</div>
                  <p className="pt-5">{productDetails.quick_facts}</p>
                  <ul className="list-disc pl-4 pt-5">
                    <li>Integer at faucibus urna.</li>
                    <li>Nullam condimentum leo id elit</li>
                    <li>Curabitur elementum</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>
        </div>
      )}
    </Layout>
  );
};

export default ProductDetail;
