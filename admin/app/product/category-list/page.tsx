"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Category } from "@/types/package";
import { ProductApiServices } from "@/app/helpers/apis/categoryApiServices";
import { toast } from "react-toastify";
import Pagination from "@mui/material/Pagination";
import Stack from "@mui/material/Stack";
const TableThree = () => {
  const router = useRouter();
  const [categoryData, setCategoryData] = useState<Category[]>([]);
  console.log("categoryData", categoryData);

  const [error, setError] = useState();
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [perPage] = useState(5);
  const fetchCategoryData = async () => {
    try {
      const res = await ProductApiServices.getCategory(page, perPage);
      if (res?.data?.success && res?.data?.response_code === "GET_SUCCESS") {
        setTotalPages(Math.ceil(res.data.pagination.total / perPage));
        setCategoryData(res.data.data);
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
  }, [page, perPage]);

  const handleChangePage = (
    event: React.ChangeEvent<unknown>,
    newPage: number
  ) => {
    setPage(newPage);
  };

  const updateCategory = async (categoryId: string) => {
    router.push(`/product/category/?categoryId=${categoryId}`);
  };

  const deleteCategory = async (categoryId: string) => {
    try {
      const res = await ProductApiServices.deleteCategory(categoryId);
      if (res?.data?.success && res?.data?.response_code === "DELETE_SUCCESS") {
        setCategoryData((prevData) =>
          prevData.filter((item) => item._id !== categoryId)
        );
        const remainingItems = categoryData.length - 1;
        const updatedTotalPages = Math.ceil(remainingItems / perPage);
        const updatedPage = page > updatedTotalPages ? updatedTotalPages : page;

        toast.success(res?.data?.message);
      } else if (
        !res?.data?.success &&
        res?.data?.response_code === "FILE_DELETE_FAILED"
      ) {
        toast.error(res?.data?.message);
      } else if (
        !res?.data?.success &&
        res?.data?.response_code === "DELETE_FAILED"
      ) {
        toast.error(res?.data?.message);
      } else {
        toast.error(res?.data?.message);
      }
    } catch (error) {
      toast.error(error as any);
    }
  };

  return (
    <div className="rounded-sm border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark">
      <div className="py-6 px-4 md:px-6 xl:px-7.5">
        <h4 className="text-xl font-semibold text-black dark:text-white">
          Shop by category list
        </h4>
      </div>
      <div className="max-w-full overflow-x-auto">
        <table className="w-full table-auto">
          <thead>
            <tr className="bg-gray-2 text-left dark:bg-meta-4">
              <th className="min-w-[220px] py-4 px-4 font-medium text-black dark:text-white xl:pl-11">
                Title
              </th>
              <th className="min-w-[150px] py-4 px-4 font-medium text-black dark:text-white">
                Image
              </th>
              <th className="min-w-[120px] py-4 px-4 font-medium text-black dark:text-white">
                Status
              </th>
              <th className="py-4 px-4 font-medium text-black dark:text-white">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {error ? (
              <>
                <tr>
                  <td colSpan={4} className="py-8 px-4 text-center">
                    <div className="font-large text-black">{error}</div>
                  </td>
                </tr>
              </>
            ) : (
              <>
                {categoryData.map((packageItem, key) => (
                  <tr key={key}>
                    <td className="border-b border-[#eee] py-5 px-4 pl-9 dark:border-strokedark xl:pl-11">
                      <h5 className="font-medium text-black dark:text-white">
                        {packageItem.title}
                      </h5>
                    </td>
                    <td className="border-b border-[#eee] py-5 px-4 dark:border-strokedark">
                      <img
                        src={packageItem.image.toString()}
                        alt={packageItem.title}
                        width={50}
                        height={50}
                      />
                    </td>
                    <td className="border-b border-[#eee] py-5 px-4 dark:border-strokedark">
                      <p
                        className={`inline-flex rounded-full bg-opacity-10 py-1 px-3 text-sm font-medium ${
                          packageItem.status === "Active"
                            ? "text-success bg-success"
                            : packageItem.status === "Inactive"
                            ? "text-danger bg-danger"
                            : "text-warning bg-warning"
                        }`}
                      >
                        {packageItem.status}
                      </p>
                    </td>
                    <td className="border-b border-[#eee] py-5 px-4 dark:border-strokedark">
                      <div className="flex items-center space-x-3.5">
                        <button
                          className="hover:text-primary"
                          onClick={() => deleteCategory(packageItem._id)}
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="18"
                            height="18"
                            viewBox="0 0 30 30"
                          >
                            <path d="M 14.984375 2.4863281 A 1.0001 1.0001 0 0 0 14 3.5 L 14 4 L 8.5 4 A 1.0001 1.0001 0 0 0 7.4863281 5 L 6 5 A 1.0001 1.0001 0 1 0 6 7 L 24 7 A 1.0001 1.0001 0 1 0 24 5 L 22.513672 5 A 1.0001 1.0001 0 0 0 21.5 4 L 16 4 L 16 3.5 A 1.0001 1.0001 0 0 0 14.984375 2.4863281 z M 6 9 L 7.7929688 24.234375 C 7.9109687 25.241375 8.7633438 26 9.7773438 26 L 20.222656 26 C 21.236656 26 22.088031 25.241375 22.207031 24.234375 L 24 9 L 6 9 z"></path>
                          </svg>
                        </button>
                        <button onClick={() => updateCategory(packageItem._id)}>
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="18"
                            height="18"
                            viewBox="0 0 30 30"
                          >
                            <path d="M 22.828125 3 C 22.316375 3 21.804562 3.1954375 21.414062 3.5859375 L 19 6 L 24 11 L 26.414062 8.5859375 C 27.195062 7.8049375 27.195062 6.5388125 26.414062 5.7578125 L 24.242188 3.5859375 C 23.851688 3.1954375 23.339875 3 22.828125 3 z M 17 8 L 5.2597656 19.740234 C 5.2597656 19.740234 6.1775313 19.658 6.5195312 20 C 6.8615312 20.342 6.58 22.58 7 23 C 7.42 23.42 9.6438906 23.124359 9.9628906 23.443359 C 10.281891 23.762359 10.259766 24.740234 10.259766 24.740234 L 22 13 L 17 8 z M 4 23 L 3.0566406 25.671875 A 1 1 0 0 0 3 26 A 1 1 0 0 0 4 27 A 1 1 0 0 0 4.328125 26.943359 A 1 1 0 0 0 4.3378906 26.939453 L 4.3632812 26.931641 A 1 1 0 0 0 4.3691406 26.927734 L 7 26 L 5.5 24.5 L 4 23 z"></path>
                          </svg>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </>
            )}
          </tbody>
        </table>
        {categoryData.length > 0 && (
          <div className="max-w-full overflow-x-auto py-8">
            <Stack spacing={2} justifyContent="center" alignItems="center">
              <Pagination
                count={totalPages}
                page={page}
                onChange={handleChangePage}
              />
            </Stack>
          </div>
        )}
      </div>
    </div>
  );
};

export default TableThree;
