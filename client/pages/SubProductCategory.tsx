import React, { useEffect, useState } from "react";
import Layout from "../components/layout";
import Link from "next/link";
import ProductApiServices from "../helpers/apis/productApiServices";
interface CategoryData {
  title: string;
}
const truncateText = (text: any, maxLength: any) => {
  if (text.length <= maxLength) {
    return text;
  }
  return text.substr(0, maxLength) + "...";
};
const SubProductCategory = () => {
  const [selectedSubCategoryId, setSelectedSubCategoryId] = useState("");
  const [priceFilter, setPriceFilter] = useState({
    price99: false,
    price100to199: false,
    price200to299: false,
    price300to399: false,
    price400to499: false,
    price400to599: false,
    price500above: false,
  });
  const [idParam, setIdParam] = useState("");
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const idValue = urlParams.get("CategoryId");
    setIdParam(idValue as any);
  }, []);
  const [subCategoryData, setSubCategoryData] = useState([]);
  const [categoryData, setCategoryData] = useState<CategoryData | null>(null);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedSubCategoryTitle, setSelectedSubCategoryTitle] = useState("");
  console.log("selectedSubCategoryTitle", selectedSubCategoryTitle);

  useEffect(() => {
    if (categoryData) {
      setSelectedCategory(categoryData.title);
      setLoading(false);
    }
  }, [categoryData]);
  const [product, setProduct] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await ProductApiServices.getSubCategoryById(idParam);
        setSubCategoryData(response?.data.data);
      } catch (error) {
        console.error("Error fetching subcategory data:", error);
      }
    };

    fetchData();
  }, [idParam]);

  useEffect(() => {
    if (idParam) {
      fetchCategoryData();
    }
  }, [idParam]);

  const fetchCategoryData = async () => {
    setLoading(true);
    try {
      const response = await ProductApiServices.getCategoryById(idParam);
      setCategoryData(response?.data.data as CategoryData);
      setLoading(false);
      console.log("Category data:", response?.data.data);
    } catch (error) {
      console.error("Error fetching category data:", error);
      setLoading(false);
    }
  };
  const handlePriceFilterChange = (filterKey) => {
    setPriceFilter((prevFilters) => ({
      ...prevFilters,
      [filterKey]: !prevFilters[filterKey],
    }));
  };
  const handleSubCategoryChange = (
    subCategoryId: any,
    subCategoryTitle: string
  ) => {
    setSelectedSubCategoryId(subCategoryId);
    setSelectedSubCategoryTitle(subCategoryTitle);
  };
  const clearSelectedSubCategory = () => {
    setSelectedSubCategoryId("");
    setSelectedSubCategoryTitle("");
  };
  useEffect(() => {
    const fetchData = async () => {
      try {
        let res;
        if (selectedSubCategoryId) {
          res = await ProductApiServices.getSubCategoryProductById(
            idParam,
            selectedSubCategoryId
          );
        } else if (idParam) {
          res = await ProductApiServices.getSubCategoryProductById(idParam);
        }
        const isPriceFilterSelected = Object.values(priceFilter).some(
          (value) => value === true
        );
        if (!isPriceFilterSelected) {
          setProduct(res?.data.data);
        } else {
          const filteredProducts = res?.data.data.filter((product) => {
            const price = parseFloat(product.price);
            if (priceFilter.price99 && price < 99) return true;
            if (priceFilter.price100to199 && price >= 100 && price <= 199)
              return true;
            if (priceFilter.price200to299 && price >= 200 && price <= 299)
              return true;
            if (priceFilter.price300to399 && price >= 300 && price <= 399)
              return true;
            if (priceFilter.price400to499 && price >= 400 && price <= 499)
              return true;
            if (priceFilter.price400to599 && price >= 500 && price <= 599)
              return true;
            if (priceFilter.price500above && price >= 500) return true;
            return false;
          });

          setProduct(filteredProducts);
        }
        if (
          res?.data?.success === true &&
          res?.data?.response_code === "GET_SUCCESS"
        ) {
          console.log(res?.data?.message);
        } else if (
          res?.data?.success === false &&
          res?.data?.response_code === "NOT_FOUND"
        ) {
          console.log(res?.data?.message);
        } else {
          console.log(res?.data?.message);
        }
      } catch (error) {
        console.error("Error fetching product data:", error);
      }
    };

    fetchData();
  }, [selectedSubCategoryId, idParam, priceFilter]);

  return (
    <Layout>
      <div className="flex flex-col md:flex-row p-5 md:p-10">
        <div className="md:w-1/3">
          <div className="text-3xl pb-12">Filter</div>
          <div>
            <div className="text-xl py-6">Category</div>
            <div>
              {loading ? (
                <div className="text-base radio-label w-60">Loading...</div>
              ) : (
                <div className="flex gap-32 items-center pb-6">
                  <span className="text-base radio-label w-60">
                    {categoryData ? categoryData.title : ""}
                  </span>
                  <input
                    style={{ height: "20px", width: "40%" }}
                    type="radio"
                    value={categoryData ? categoryData.title : ""}
                    checked={
                      selectedCategory ===
                      (categoryData ? categoryData.title : "")
                    }
                    onChange={() =>
                      setSelectedCategory(
                        categoryData ? categoryData.title : ""
                      )
                    }
                  />
                </div>
              )}
              <div className="border border-solid w-full"></div>
            </div>
          </div>
          <div>
            <div className="text-xl py-6">Sub Category</div>
            <div className="flex flex-col gap-6 pb-6">
              {subCategoryData.map((subcategory) => (
                <div key={subcategory._id}>
                  <RadioButton
                    label={subcategory.title}
                    value={subcategory._id}
                    selectSubCategory={selectedSubCategoryId}
                    onChange={handleSubCategoryChange}
                  />
                </div>
              ))}
            </div>
          </div>
          <div className="border border-solid w-full"></div>
          <div>
            <div className="text-xl py-6">Price</div>
            <div className="flex flex-col gap-6 pb-6">
              <PriceCheckbox
                label="Below 99"
                value="price99"
                checked={priceFilter.price99}
                onChange={() => handlePriceFilterChange("price99")}
              />
              <PriceCheckbox
                label="100 - 199"
                value="price100to199"
                checked={priceFilter.price100to199}
                onChange={() => handlePriceFilterChange("price100to199")}
              />
              <PriceCheckbox
                label="200 - 299"
                value="price200to299"
                checked={priceFilter.price200to299}
                onChange={() => handlePriceFilterChange("price200to299")}
              />
              <PriceCheckbox
                label="300 - 399"
                value="price300to399"
                checked={priceFilter.price300to399}
                onChange={() => handlePriceFilterChange("price300to399")}
              />
              <PriceCheckbox
                label="500 above"
                value="price500above"
                checked={priceFilter.price500above}
                onChange={() => handlePriceFilterChange("price500above")}
              />
            </div>
          </div>
        </div>
        <div className="md:w-2/1 md:pl-5">
          <div className="text-3xl pb-20">
            {loading ? (
              <div className="text-3xl pb-20 pl-10">Loading...</div>
            ) : categoryData ? (
              categoryData.title
            ) : (
              ""
            )}
          </div>
          {selectedSubCategoryTitle && (
            <div className="pb-5 pl-5">
              <div
                className="bg-gray-200 rounded-full py-1 px-4 flex items-center inline-block"
                style={{ width: "fit-content" }}
              >
                <span className="mr-2 overflow-hidden whitespace-nowrap overflow-ellipsis">
                  {selectedSubCategoryTitle}
                </span>
                <button
                  className="focus:outline-none"
                  onClick={clearSelectedSubCategory}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-4 w-4 text-gray-500"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M5.293 6.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414L11.414 12l3.293 3.293a1 1 0 01-1.414 1.414L10 13.414l-3.293 3.293a1 1 0 01-1.414-1.414L8.586 12 5.293 8.707a1 1 0 010-1.414z"
                      clipRule="evenodd"
                    />
                  </svg>
                </button>
              </div>
            </div>
          )}

          <div className="gap-6 pb-10 flex flex-wrap">
            {product &&
              product.length > 0 &&
              product.map((item) => (
                <Link
                  key={item._id}
                  href={`/ProductDetail/?productId=${item._id}`}
                >
                  <div
                    key={item._id}
                    className="mx-auto w-80 transform overflow-hidden rounded-lg bg-white dark:bg-slate-800 border border-gray"
                  >
                    <div className="h-72 flex items-center">
                      <img
                        className="w-70 p-8 object-cover object-center"
                        src={item.image}
                        alt="Product Image"
                      />
                    </div>

                    <div className="p-4 w-full">
                      <h2 className="mb-2 text-lg font-medium dark:text-white text-gray-900">
                        {truncateText(item.title, 20)}
                      </h2>
                      <p className="mb-2 text-base dark:text-gray-300 text-gray-700">
                        {truncateText(item.description, 20)}
                      </p>
                      <div className="flex items-center">
                        <p className="mr-2 text-lg font-semibold text-gray-900 dark:text-white">
                          ${parseFloat(item.price).toFixed(2)}{" "}
                        </p>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
          </div>
        </div>
      </div>
    </Layout>
  );
};

const RadioButton = ({ label, value, selectSubCategory, onChange }) => {
  return (
    <div className="flex gap-32 items-center">
      <span className="text-base radio-label w-60">{label}</span>
      <input
        style={{ height: "20px", width: "40%" }}
        type="radio"
        value={value}
        checked={selectSubCategory === value}
        onChange={() => onChange(value, label)}
      />
    </div>
  );
};

const PriceCheckbox = ({ label, value, checked, onChange }) => {
  return (
    <div className="flex gap-32 items-center">
      <span className="text-base checkbox-label w-60">{label}</span>
      <input
        style={{ height: "20px", width: "40%" }}
        type="checkbox"
        value={value}
        checked={checked}
        onChange={onChange}
      />
    </div>
  );
};
export default SubProductCategory;
