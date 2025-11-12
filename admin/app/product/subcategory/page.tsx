"use client";
import { useEffect, useState } from "react";
import Breadcrumb from "@/components/Breadcrumbs/Breadcrumb";
import SubProductApiServices from "@/app/helpers/apis/subCategoryApiServices";
import { Category, SubCategory, SubCategoryById } from "@/types/package";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";
import SubCategoryApiServices from "@/app/helpers/apis/subCategoryApiServices";
import SubCategoryProductApiServices from "@/app/helpers/apis/subCategoryProductApiServices";

const SubCategoryPage = () => {
  const router = useRouter();
  const [idParam, setIdParam] = useState("");
  const [selectedOption, setSelectedOption] = useState("Active");
  const [selectedOptionCategory, setSelectedOptionCategory] = useState("");
  const [loading, setLoading] = useState(false);
  const handleOptionChange = (option: any) => {
    setSelectedOption(option);
  };
  const [categoryData, setCategoryData] = useState<Category[]>([]);
  const [error, setError] = useState();
  const [subCategoryData, setsubCategoryData] =
    useState<SubCategoryById | null>(null);
  useEffect(() => {
    if (
      subCategoryData &&
      subCategoryData.data &&
      subCategoryData.data.category_id
    ) {
      setSelectedOptionCategory(subCategoryData.data.category_id._id);
    }
  }, [subCategoryData]);

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const idValue = urlParams.get("subCategoryId");
    setIdParam(idValue as any);
  }, []);
  useEffect(() => {
    const fetchIDBySubCategoryData = async () => {
      try {
        if (idParam) {
          const res = await SubProductApiServices.getSubCategoryById(idParam);
          if (res) {
            setsubCategoryData(res?.data as any);
            if (res?.data?.data?.status === "Active") {
              setSelectedOption("Active");
            } else if (res?.data?.data?.status === "Inactive") {
              setSelectedOption("Inactive");
            }
          }
        }
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };
    fetchIDBySubCategoryData();
  }, [idParam]);

  const fetchCategoryData = async () => {
    try {
      const res = await SubCategoryProductApiServices.getCategory();
      if (res?.data?.success && res?.data?.response_code === "GET_SUCCESS") {
        const activeCategories = res.data.data.filter(
          (category: any) => category.status === "Active"
        );
        setCategoryData(activeCategories);
      } else if (
        !res?.data?.success &&
        res?.data?.response_code === "NOT_FOUND"
      ) {
        setError(res?.data?.message as any);
      } else {
        toast.error(res?.data?.message);
      }
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  useEffect(() => {
    fetchCategoryData();
  }, []);

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    const values = {
      title: e.target.elements.title.value,
      category_id: e.target.elements.category_id.value,
      status: selectedOption,
    };
    setLoading(true);
    try {
      if (idParam) {
        const res = await SubCategoryApiServices.updateSubcategory(
          idParam,
          values as any
        );
        if (
          res?.data?.success &&
          res?.data?.response_code === "UPDATE_SUCCESS"
        ) {
          toast.success(res?.data?.message);
          router.push("/product/subcategory-list");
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
        router.push("/product/subcategory-list");
      } else {
        const res = await SubCategoryApiServices.addSubCategory(values as any);
        console.log("Response:", res);
        if (
          res?.data?.success &&
          res?.data?.response_code === "CREATE_SUCCESS"
        ) {
          toast.success(res?.data?.message);
          router.push("/product/subcategory-list");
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

  const handleSelectChange = (event: any) => {
    setSelectedOptionCategory(event.target.value);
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
                    defaultValue={subCategoryData?.data?.title || ""}
                    placeholder="sub category title"
                    className="w-full rounded-lg border-[1.5px] border-stroke bg-transparent py-3 px-5 font-medium outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:focus:border-primary"
                  />
                </div>
                <div>
                  <label htmlFor="selectField">Select a category:</label>
                  <select
                    id="selectField"
                    value={selectedOptionCategory}
                    onChange={handleSelectChange}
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
                  <label className="mb-3 block text-black dark:text-white">
                    Status
                  </label>
                  <div className="flex gap-5">
                    <div>
                      <label
                        htmlFor="activeRadio"
                        className="flex cursor-pointer select-none items-center"
                      >
                        <div className="relative">
                          <input
                            value={status || ""}
                            type="radio"
                            id="activeRadio"
                            name="radioGroup"
                            className="sr-only"
                            checked={selectedOption === "Active"}
                            onChange={() => handleOptionChange("Active")}
                          />
                          <div
                            className={`mr-2 flex h-5 w-5 items-center justify-center rounded-full border ${
                              selectedOption === "Active" && "border-primary"
                            }`}
                          >
                            <span
                              className={`h-2.5 w-2.5  rounded-full bg-transparent ${
                                selectedOption === "Active" && "!bg-primary"
                              }`}
                            />
                          </div>
                        </div>
                        Active
                      </label>
                    </div>
                    <div>
                      <label
                        htmlFor="inactiveRadio"
                        className="flex cursor-pointer select-none items-center"
                      >
                        <div className="relative">
                          <input
                            value={status || ""}
                            type="radio"
                            id="inactiveRadio"
                            name="radioGroup"
                            className="sr-only"
                            checked={selectedOption === "Inactive"}
                            onChange={() => handleOptionChange("Inactive")}
                          />
                          <div
                            className={`mr-2 flex h-5 w-5 items-center justify-center rounded-full border ${
                              selectedOption === "Inactive" && "border-primary"
                            }`}
                          >
                            <span
                              className={`h-2.5 w-2.5 rounded-full bg-transparent ${
                                selectedOption == "Inactive" && "!bg-primary"
                              }`}
                            />
                          </div>
                        </div>
                        Inactive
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

export default SubCategoryPage;
