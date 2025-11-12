"use client";
import { useEffect, useState } from "react";
import Breadcrumb from "@/components/Breadcrumbs/Breadcrumb";
import SubProductApiServices from "@/app/helpers/apis/subCategoryProductApiServices";
import { Category, SubCategoryById } from "@/types/package";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";
import SubCategoryProductApiServices from "@/app/helpers/apis/subCategoryProductApiServices";

interface SubCategory {
  _id: string;
  title: string;
}

const SubCategoryProduct = () => {
  const router = useRouter();
  const [idParam, setIdParam] = useState("");
  const [isChecked, setIsChecked] = useState("In_Stock");
  const [inputImage, setInputImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [subCategories, setSubCategories] = useState<SubCategory[]>([]);
  const [categoryData, setCategoryData] = useState<Category[]>([]);
  const [subCategoryProductData, setsubCategoryProductData] =
    useState<SubCategoryById | null>(null);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedSubCategory, setSelectedSubCategory] = useState("");

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const idValue = urlParams.get("subCategoryId");
    setIdParam(idValue as any);
  }, []);

  useEffect(() => {
    if (idParam) {
      fetchSubCategoryProductData(idParam);
    }
  }, [idParam]);

  const fetchSubCategoryProductData = async (id: string) => {
    try {
      const res = await SubCategoryProductApiServices.getIdBySubCategoryProduct(
        id
      );
      if (res) {
        setsubCategoryProductData(res?.data as any);
        setIsChecked(res?.data?.data?.status || "In_Stock");
        setSelectedCategory(res?.data?.data?.category_id?._id || "");
        setSelectedSubCategory(res?.data?.data?.subcategory_id?._id || "");
        fetchSubCategories(res?.data?.data?.category_id?._id);
      }
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const fetchSubCategories = async (categoryId: string) => {
    try {
      const res = await SubCategoryProductApiServices.getSubCategoryById(
        categoryId
      );
      if (res?.data?.success && res?.data?.response_code === "GET_SUCCESS") {
        const activeSubCategories = res.data.data.filter(
          (subcategory: any) => subcategory.status === "Active"
        );
        setSubCategories(activeSubCategories);
      } else {
        toast.error(res?.data?.message);
      }
    } catch (error: any) {
      toast.error(error);
    }
  };

  useEffect(() => {
    fetchCategoryData();
  }, []);
  const handleSubmit = async (e: any) => {
    e.preventDefault();
    let formData = new FormData();
    formData.append("title", e.target.elements.title.value);
    formData.append("category_id", e.target.elements.category_id.value);
    formData.append("subcategory_id", e.target.elements.subcategory_id.value);
    formData.append("description", e.target.elements.description.value);
    formData.append("price", e.target.elements.price.value);
    formData.append("quick_facts", e.target.elements.quick_facts.value);
    formData.append("status", isChecked);
    if (inputImage !== null) {
      formData.append("image", inputImage);
    } else {
      console.log("No image selected");
    }
    setLoading(true);
    try {
      if (idParam) {
        const res =
          await SubCategoryProductApiServices.updateSubCategoryProduct(
            idParam,
            formData as any
          );
        if (
          res?.data?.success &&
          res?.data?.response_code === "UPDATE_SUCCESS"
        ) {
          toast.success(res?.data?.message);
          router.push("/product/subcategory-product-list");
        } else if (
          !res?.data?.success &&
          res?.data?.response_code === "FILE_DELETE_FAILED"
        ) {
          toast.error(res?.data?.message);
        } else if (
          !res?.data?.success &&
          res?.data?.response_code === "NOT_FOUND"
        ) {
          toast.error(res?.data?.message);
        } else {
          toast.error(res?.data?.message);
        }
      } else {
        const res = await SubCategoryProductApiServices.addSubCategoryProduct(
          formData
        );
        console.log("Response:", res);
        if (
          res?.data?.success &&
          res?.data?.response_code === "CREATE_SUCCESS"
        ) {
          toast.success(res?.data?.message);
          router.push("/product/subcategory-product-list");
        } else if (
          !res?.data?.success &&
          res?.data?.response_code === "REQUIRED"
        ) {
          toast.error(res?.data?.message);
        } else {
          toast.error(res?.data?.message);
        }
      }
    } catch (error) {
      toast.error(error as any);
    } finally {
      setLoading(false);
    }
  };
  const fetchCategoryData = async () => {
    try {
      const res = await SubProductApiServices.getCategory();
      if (res?.data?.success && res?.data?.response_code === "GET_SUCCESS") {
        const activeCategories = res.data.data.filter(
          (category: any) => category.status === "Active"
        );
        setCategoryData(activeCategories);
      } else if (
        !res?.data?.success &&
        res?.data?.response_code === "NOT_FOUND"
      ) {
        toast.error(res?.data?.message);
      } else {
        toast.error(res?.data?.message);
      }
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const handleCategoryChange = async (
    event: React.ChangeEvent<HTMLSelectElement>
  ) => {
    const categoryId = event.target.value;
    setSelectedCategory(categoryId);
    fetchSubCategories(categoryId);
  };

  const handleSubCategoryChange = (
    event: React.ChangeEvent<HTMLSelectElement>
  ) => {
    setSelectedSubCategory(event.target.value);
  };

  const onChangeInput = (e: any) => {
    setInputImage(e?.target?.files[0]);
  };

  const handleOptionChange = (option: string) => {
    setIsChecked(option);
  };

  return (
    <>
      <Breadcrumb
        pageName={idParam ? "Update Sub Category" : "Add Sub Category"}
      />
      <form onSubmit={handleSubmit}>
        <div className="grid ">
          <div className="flex flex-col gap-9">
            <div className="rounded-sm border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark">
              <div className="border-b border-stroke py-4 px-6.5 dark:border-strokedark">
                <h3 className="font-medium text-black dark:text-white">
                  {idParam ? "Update Sub Category" : "Add Sub Category"}
                </h3>
              </div>
              <div className="flex flex-col gap-5.5 p-6.5">
                <div>
                  <label className="mb-3 block text-black dark:text-white">
                    Title
                  </label>
                  <input
                    type="text"
                    name="title"
                    defaultValue={subCategoryProductData?.data?.title || ""}
                    placeholder="sub product category title"
                    className="w-full rounded-lg border-[1.5px] border-stroke bg-transparent py-3 px-5 font-medium outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:focus:border-primary"
                  />
                </div>
                <div>
                  <label className="mb-2.5 block text-black dark:text-white">
                    Category
                  </label>
                  <select
                    id="selectField"
                    value={selectedCategory}
                    onChange={handleCategoryChange}
                    className="relative z-20 w-full appearance-none rounded border border-stroke bg-transparent py-3 px-5 outline-none transition focus:border-primary active:border-primary dark:border-form-strokedark dark:bg-form-input dark:focus:border-primary"
                    name="category_id"
                  >
                    <option value="">Choose an option</option>
                    {categoryData.map((category) => (
                      <option key={category._id} value={category._id}>
                        {category.title}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-2.5 block text-black dark:text-white">
                    Sub Category
                  </label>
                  <select
                    id="selectFieldCategory"
                    value={selectedSubCategory}
                    onChange={handleSubCategoryChange}
                    className="relative z-20 w-full appearance-none rounded border border-stroke bg-transparent py-3 px-5 outline-none transition focus:border-primary active:border-primary dark:border-form-strokedark dark:bg-form-input dark:focus:border-primary"
                    name="subcategory_id"
                  >
                    <option value="">Choose an option</option>
                    {subCategories.map((subcategory) => (
                      <option key={subcategory._id} value={subcategory._id}>
                        {subcategory.title}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-3 block text-black dark:text-white">
                    Description
                  </label>
                  <textarea
                    name="description"
                    defaultValue={
                      subCategoryProductData?.data?.description || ""
                    }
                    rows={6}
                    placeholder="Description"
                    className="w-full rounded-lg border-[1.5px] border-stroke bg-transparent py-3 px-5 font-medium outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:focus:border-primary"
                  ></textarea>
                </div>
                <div>
                  <label className="mb-3 block text-black dark:text-white">
                    Price
                  </label>
                  <input
                    type="text"
                    name="price"
                    defaultValue={subCategoryProductData?.data?.price || ""}
                    placeholder="Price"
                    className="w-full rounded-lg border-[1.5px] border-stroke bg-transparent py-3 px-5 font-medium outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:focus:border-primary"
                  />
                </div>
                <div>
                  <label className="mb-3 block text-black dark:text-white">
                    Quick Facts
                  </label>
                  <textarea
                    name="quick_facts"
                    defaultValue={
                      subCategoryProductData?.data?.quick_facts || ""
                    }
                    rows={6}
                    placeholder="Quick Facts"
                    className="w-full rounded-lg border-[1.5px] border-stroke bg-transparent py-3 px-5 font-medium outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:focus:border-primary"
                  ></textarea>
                </div>
                <div>
                  <label className="mb-4 block text-black dark:text-white">
                    Image
                  </label>
                  <input
                    type="file"
                    name="image"
                    onChange={onChangeInput}
                    className="w-full cursor-pointer rounded-lg border-[1.5px] border-stroke bg-transparent font-medium outline-none transition file:mr-5 file:border-collapse file:cursor-pointer file:border-0 file:border-r file:border-solid file:border-stroke file:bg-whiter file:py-3 file:px-5 file:hover:bg-primary file:hover:bg-opacity-10 focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:file:border-form-strokedark dark:file:bg-white/30 dark:file:text-white dark:focus:border-primary"
                  />
                  {subCategoryProductData?.data?.image && (
                    <img
                      className="w-8"
                      src={subCategoryProductData?.data?.image}
                      alt="SubCategory Image"
                    />
                  )}
                </div>
                <div>
                  <label className="mb-3 block text-black dark:text-white">
                    Status
                  </label>
                  <div className="flex gap-5">
                    <div>
                      <label
                        htmlFor="In_StockRadio"
                        className="flex cursor-pointer select-none items-center"
                      >
                        <div className="relative">
                          <input
                            value={status || ""}
                            type="radio"
                            id="In_StockRadio"
                            name="radioGroup"
                            className="sr-only"
                            checked={isChecked === "In_Stock"}
                            onChange={() => handleOptionChange("In_Stock")}
                          />
                          <div
                            className={`mr-2 flex h-5 w-5 items-center justify-center rounded-full border ${
                              isChecked === "In_Stock" && "border-primary"
                            }`}
                          >
                            <span
                              className={`h-2.5 w-2.5  rounded-full bg-transparent ${
                                isChecked === "In_Stock" && "!bg-primary"
                              }`}
                            />
                          </div>
                        </div>
                        In Stock
                      </label>
                    </div>
                    <div>
                      <label
                        htmlFor="Out_of_StockRadio"
                        className="flex cursor-pointer select-none items-center"
                      >
                        <div className="relative">
                          <input
                            value={status || ""}
                            type="radio"
                            id="Out_of_StockRadio"
                            name="radioGroup"
                            className="sr-only"
                            checked={isChecked === "Out_of_Stock"}
                            onChange={() => handleOptionChange("Out_of_Stock")}
                          />
                          <div
                            className={`mr-2 flex h-5 w-5 items-center justify-center rounded-full border ${
                              isChecked === "Out_of_Stock" && "border-primary"
                            }`}
                          >
                            <span
                              className={`h-2.5 w-2.5 rounded-full bg-transparent ${
                                isChecked == "Out_of_Stock" && "!bg-primary"
                              }`}
                            />
                          </div>
                        </div>
                        Out of Stock
                      </label>
                    </div>
                  </div>
                </div>
                <div className="pb-5">
                  <button
                    type="submit"
                    disabled={loading}
                    className={`w-full text-white bg-primary hover:bg-primary focus:ring-4 focus:outline-none focus:ring-primary-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-primary-600 dark:hover:bg-primary-700 dark:focus:ring-primary-800 ${
                      loading && "opacity-50 cursor-not-allowed"
                    }`}
                  >
                    <span>Submit</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </form>
    </>
  );
};

export default SubCategoryProduct;
