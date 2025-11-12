import React, { useState, useEffect } from "react";
import Link from "next/link";
import ProductApiServices from "../../helpers/apis/productApiServices";

const ShopByCategories = () => {
  const [categories, setCategories] = useState([]);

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

  return (
    <div className="container mx-auto mt-10 p-4">
      <div className="text-3xl font-bold text-center mb-8 py-8">
        Shop By Categories
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
        {categories.map((category) => (
          <div key={category._id} className="text-center cursor-pointer">
            <Link href={`/SubProductCategory/?CategoryId=${category._id}`}>
              <div className="w-48 h-48 border border-gray bg-white rounded-lg overflow-hidden mx-auto mb-4 p-4 transition-transform transform hover:shadow-lg">
                <img
                  src={category.image}
                  alt={category.title}
                  className="w-full h-full object-cover"
                />
              </div>
            </Link>
            <div className="text-base font-bold">{category.title}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ShopByCategories;
