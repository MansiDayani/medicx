import React, { useEffect, useState } from "react";
import Link from "next/link";
import ProductApiServices from "../helpers/apis/productApiServices";
import CartApiServices from "../helpers/apis/cartApiServices";
import { AxiosResponse } from "axios";
import { IApiResponse } from "../helpers/IApis";

const PagesCategories = [
  {
    items: [
      { name: "Contact us", url: "/contact_us" },
      { name: "Blog", url: "/blog" },
    ],
  },
];

const Header = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [categories, setCategories] = useState([]);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const token = localStorage.getItem("access_token");
    if (token) {
      setIsLoggedIn(true);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("access_token");
    setIsLoggedIn(false);
    setIsDropdownOpen(false);
  };

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const getShopByCategories = async () => {
    try {
      const res = await ProductApiServices.getCategory();
      if (res?.data?.success) {
        const activeCategories = res?.data?.data?.filter(
          (category) => category.status === "Active"
        );
        setCategories(activeCategories);
      } else {
        console.error("Error fetching categories:", res?.data?.message);
      }
    } catch (error) {
      console.error("Error fetching categories:", error);
    }
  };

  useEffect(() => {
    getShopByCategories();
  }, []);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response: AxiosResponse<IApiResponse<any>> =
          await CartApiServices.viewCart(
            localStorage.getItem("access_token") || ""
          );

        if (response && response.data && response.data.data) {
          const pendingItems = response.data.data.filter(
            (item: any) => item.status === "Pending"
          );
          const pendingCount = pendingItems.length;

          setCount(pendingCount);
          console.log("Pending count:", pendingCount);
        } else {
          console.error("Empty or invalid response received.");
        }
      } catch (error) {
        console.error("Error fetching count:", error);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="px-4 sm:px-7">
      <header className="relative pb-4">
        <nav className="flex justify-between items-center pt-6">
          <div className="text-black text-4xl font-semibold font-mono text-center w-[130px] md:w-[200px] flex items-center">
            <Link href="/">Medicx</Link>
          </div>
          <div className="hidden lg:flex items-center gap-3 navLinks duration-500 absolute md:static md:w-auto w-full md:h-auto h-[85vh] bg-white flex md:items-center gap-[1.5vw] top-[100%] left-[-100%] px-5 md:py-0 py-5">
            <ul className="flex flex-row flex-col md:flex-row md:items-center md:gap-[2vw] gap-8">
              <li className="relative max-w-fit pr-3 lg:pr-0 py-1">
                <Link href="/"> Home</Link>
              </li>
              <li className="hoverable">
                <a href="#">Pages</a>
                <div className="p-6 mega-menu mb-16 sm:mb-0 shadow-xl bg-white">
                  <div className="gap-4">
                    {PagesCategories.map((category, index) => (
                      <div key={index}>
                        <ul>
                          {category.items.map((item, itemIndex) => (
                            <li
                              key={itemIndex}
                              className="hover:text-black hover:font-semibold cursor-pointer mb-2"
                            >
                              <a href={item.url}>{item.name}</a>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              </li>
              <li className="hoverable">
                <a href="#">Healthcare</a>
                <div className="p-6 mega-menu mb-16 sm:mb-0 shadow-xl bg-white">
                  <div className="grid">
                    {categories.map((category) => (
                      <div key={category._id}>
                        <ul>
                          <li className="hover:text-black hover:font-semibold cursor-pointer mb-2">
                            <Link
                              href={`/SubProductCategory/?CategoryId=${category._id}`}
                            >
                              {category.title}
                            </Link>
                          </li>
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              </li>
              <li className="relative max-w-fit pr-3 lg:pr-0 py-1">
                <Link href="/blog">Blog</Link>
              </li>
              <li className="relative max-w-fit pr-3 lg:pr-0 py-1">
                <Link href="/contact_us">ContactUs</Link>
              </li>
            </ul>
          </div>
          <div className="flex items-center gap-3">
            <div className="lg:hidden">
              <button
                onClick={toggleSidebar}
                className="text-gray-600 focus:outline-none focus:text-gray-800"
              >
                <svg
                  className="w-6 h-6"
                  aria-hidden="true"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="4"
                    d="M4 6h16M4 12h16m-7 6h7"
                  />
                </svg>
              </button>
            </div>
            <div className="lg:flex items-center gap-5 hidden">
              <div className="cursor-pointer">
                {isLoggedIn ? (
                  <div
                    className="flex items-center gap-1 hidden lg:flex"
                    onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  >
                    <svg
                      className="w-6 h-6 text-gray-800 dark:text-white"
                      aria-hidden="true"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 14 18"
                    >
                      <path
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M7 8a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Zm-2 3h4a4 4 0 0 1 4 4v2H1v-2a4 4 0 0 1 4-4Z"
                      />
                    </svg>
                    User
                    {isDropdownOpen && (
                      <div className="absolute top-full right-0 mt-2 w-48 bg-white border border-gray-200 rounded shadow-lg z-10">
                        <Link
                          className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                          href="/order_history"
                        >
                          Your Order History
                        </Link>
                        <button
                          className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                          onClick={handleLogout}
                        >
                          Logout
                        </button>
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    className="flex items-center gap-1 hidden lg:flex"
                    href="/Authentication/login"
                  >
                    <svg
                      className="w-6 h-6 text-gray-800 dark:text-white"
                      aria-hidden="true"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 14 18"
                    >
                      <path
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M7 8a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Zm-2 3h4a4 4 0 0 1 4 4v2H1v-2a4 4 0 0 1 4-4Z"
                      />
                    </svg>
                    Hello, Login
                  </Link>
                )}
              </div>
              <Link href="/cart">
                <div className="flex items-center gap-1 hidden lg:flex relative">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="2"
                    stroke="currentColor"
                    className="w-8 h-8"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z"
                    />
                  </svg>
                  <div className="relative">
                    <span>Cart</span>
                    {count > 0 && (
                      <span className="absolute top-[-7px] right-[-23px] bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">
                        {count}
                      </span>
                    )}
                  </div>
                </div>
              </Link>
            </div>
          </div>
        </nav>
      </header>
      {isSidebarOpen && (
        <div
          className="lg:hidden fixed inset-0 z-50 bg-gray-800 bg-opacity-50"
          onClick={toggleSidebar}
        ></div>
      )}
      <div
        className={`navLinks lg:hidden fixed inset-y-0 left-0 z-50 w-[80%] bg-white transform duration-500 ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <ul className="flex flex-col pt-16 pb-10 px-5 gap-8">
          <div className="cursor-pointer">
            {isLoggedIn ? (
              <div
                className="flex items-center gap-1 lg:flex"
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              >
                <svg
                  className="w-6 h-6 text-gray-800 dark:text-white"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 14 18"
                >
                  <path
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M7 8a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Zm-2 3h4a4 4 0 0 1 4 4v2H1v-2a4 4 0 0 1 4-4Z"
                  />
                </svg>
                User
                {isDropdownOpen && (
                  <div className="absolute top-full right-0 mt-2 w-48 bg-white border border-gray-200 rounded shadow-lg z-10">
                    <Link
                      className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      href="/order_history"
                    >
                      Your Order History
                    </Link>
                    <button
                      className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      onClick={handleLogout}
                    >
                      Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link
                className="flex items-center gap-1 lg:flex"
                href="/Authentication/login"
              >
                <svg
                  className="w-6 h-6 text-gray-800 dark:text-white"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 14 18"
                >
                  <path
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M7 8a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Zm-2 3h4a4 4 0 0 1 4 4v2H1v-2a4 4 0 0 1 4-4Z"
                  />
                </svg>
                Hello, Login
              </Link>
            )}
          </div>
          <Link href="/cart">
            <div className="flex items-center gap-1 lg:flex relative">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="2"
                stroke="currentColor"
                className="w-8 h-8"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z"
                />
              </svg>
              <div className="relative">
                <span>Cart</span>
                {count > 0 && (
                  <span className="absolute top-[-7px] right-[-23px] bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">
                    {count}
                  </span>
                )}
              </div>
            </div>
          </Link>
          <li className="relative max-w-fit pr-3 lg:pr-0 py-1">
            <Link href="/">Home</Link>
          </li>
          <li className="hoverable">
            <a href="#">Pages</a>
            <div className="p-6 mega-menu mb-16 sm:mb-0 shadow-xl bg-white">
              <div className="gap-4">
                {PagesCategories.map((category, index) => (
                  <div key={index}>
                    <ul>
                      {category.items.map((item, itemIndex) => (
                        <li
                          key={itemIndex}
                          className="hover:text-black hover:font-semibold cursor-pointer mb-2"
                        >
                          <a href={item.url}>{item.name}</a>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </li>
          <li className="hoverable">
            <a href="#">Healthcare</a>
            <div className="p-6 mega-menu mb-16 sm:mb-0 shadow-xl bg-white">
              <div className="grid">
                {categories.map((category) => (
                  <div key={category._id}>
                    <ul>
                      <li className="hover:text-black hover:font-semibold cursor-pointer mb-2">
                        <Link
                          href={`/SubProductCategory/?CategoryId=${category._id}`}
                        >
                          {category.title}
                        </Link>
                      </li>
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </li>
          <li className="relative max-w-fit pr-3 lg:pr-0 py-1">
            <Link href="/blog">Blog</Link>
          </li>
          <li className="relative max-w-fit pr-3 lg:pr-0 py-1">
            <Link href="/contact_us">ContactUs</Link>
          </li>
          <li>
            <Link href="/">
              <button
                className="relative max-w-fit pr-3 lg:pr-0 py-1"
                onClick={handleLogout}
              >
                Logout
              </button>
            </Link>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Header;
