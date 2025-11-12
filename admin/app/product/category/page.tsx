"use client";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import Breadcrumb from "@/components/Breadcrumbs/Breadcrumb";
import { ProductApiServices } from "@/app/helpers/apis/categoryApiServices";
import { toast } from "react-toastify";

interface CategoryData {
  data: any;
  title: string;
  image: any;
  status: any;
}

const Product = () => {
  const router = useRouter();
  const [idParam, setIdParam] = useState("");
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const idValue = urlParams.get("categoryId");
    setIdParam(idValue as any);
  }, []);
  const [categoryData, setCategoryData] = useState<CategoryData | null>(null);
  const status = categoryData?.data?.status;
  const [selectedOption, setSelectedOption] = useState("Active");
  const [inputImage, setInputImage] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleOptionChange = (option: any) => {
    setSelectedOption(option);
  };

  useEffect(() => {
    const fetchCategoryDataByID = async () => {
      try {
        if (idParam) {
          const res = await ProductApiServices.getCategoryById(idParam);
          if (res) {
            setCategoryData(res?.data as any);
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
    fetchCategoryDataByID();
  }, [idParam]);

  const handleCategory = async (e: any) => {
    e.preventDefault();
    let formData = new FormData();
    formData.append("title", e.target.elements.title.value);
    formData.append("status", selectedOption || status);

    if (inputImage !== null) {
      formData.append("image", inputImage);
    } else {
      console.log("No image selected");
    }
    setLoading(true);
    try {
      if (idParam) {
        const res = await ProductApiServices.updateCategory(
          idParam,
          formData as any
        );
        if (
          res?.data?.success &&
          res?.data?.response_code === "UPDATE_SUCCESS"
        ) {
          toast.success(res?.data?.message);
          router.push("/product/category-list");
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
        router.push("/product/category-list");
      } else {
        const res = await ProductApiServices.category(formData);
        console.log("Response:", res);

        if (
          res?.data?.success &&
          res?.data?.response_code === "CREATE_SUCCESS"
        ) {
          toast.success(res?.data?.message);
          router.push("/product/category-list");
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

  const onChangeInput = (e: any) => {
    setInputImage(e?.target?.files[0]);
  };
  return (
    <>
      <Breadcrumb pageName={idParam ? "Update Category" : "Add Category"} />
      <div className="grid ">
        <div className="flex flex-col gap-9">
          <div className="rounded-sm border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark">
            <div className="border-b border-stroke py-4 px-6.5 dark:border-strokedark">
              <h3 className="font-medium text-black dark:text-white">
                {idParam ? "Update Category" : "Add Category"}
              </h3>
            </div>
            <form onSubmit={handleCategory}>
              <div className="flex flex-col gap-5.5 p-6.5">
                <div>
                  <label className="mb-3 block text-black dark:text-white">
                    Title
                  </label>
                  <input
                    type="text"
                    name="title"
                    defaultValue={categoryData?.data?.title || ""}
                    placeholder="Default Input"
                    className="w-full rounded-lg border-[1.5px] border-stroke bg-transparent py-3 px-5 font-medium outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:focus:border-primary"
                  />
                </div>
                <div>
                  <div>
                    <label className="mb-4 block text-black dark:text-white">
                      Image
                    </label>
                    <input
                      name="image"
                      type="file"
                      onChange={onChangeInput}
                      className="w-full cursor-pointer rounded-lg border-[1.5px] border-stroke bg-transparent font-medium outline-none transition file:mr-5 file:border-collapse file:cursor-pointer file:border-0 file:border-r file:border-solid file:border-stroke file:bg-whiter file:py-3 file:px-5 file:hover:bg-primary file:hover:bg-opacity-10 focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:file:border-form-strokedark dark:file:bg-white/30 dark:file:text-white dark:focus:border-primary"
                    />
                    {categoryData?.data?.image && (
                      <img
                        className="w-8"
                        src={categoryData?.data?.image}
                        alt="Category Image"
                      />
                    )}
                  </div>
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
                    {loading ? (
                      <div className="flex items-center justify-center space-x-2">
                        <div className="animate-spin">
                          <svg
                            className="w-4 h-4 border-t-2 border-white rounded-full"
                            viewBox="0 0 24 24"
                          ></svg>
                        </div>
                      </div>
                    ) : (
                      <span>Submit</span>
                    )}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default Product;
