"use client";
import contactUsApiServices from "@/app/helpers/apis/contactUsApiServices";
import { ContactUs } from "@/types/package";
import Pagination from "@mui/material/Pagination";
import Stack from "@mui/material/Stack";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

const ContactUs = () => {
  const [contactUsData, setContactUs] = useState<ContactUs[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [perPage] = useState(5);
  const [error, setError] = useState();
  const fetchContactUs = async () => {
    try {
      const res = await contactUsApiServices.getContactUs(page, perPage);
      if (res?.data?.success && res?.data?.response_code === "GET_SUCCESS") {
        console.log(res.data.pagination.total);
        setTotalPages(Math.ceil(res.data.pagination.total / perPage));
        setContactUs(res.data.data);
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

  const deleteContactUs = async (contactUsId: string) => {
    try {
      const res = await contactUsApiServices.deleteContactUs(contactUsId);
      if (res?.data?.success && res?.data?.response_code === "DELETE_SUCCESS") {
        setContactUs((prevData) =>
          prevData.filter((item) => item._id !== contactUsId)
        );
        const remainingItems = contactUsData.length - 1;
        const updatedTotalPages = Math.ceil(remainingItems / perPage);
        const updatedPage = page > updatedTotalPages ? updatedTotalPages : page;

        toast.success(res?.data?.message);
      } else if (
        !res?.data?.success &&
        res?.data?.response_code === "SOMETHING_WENT_WRONG"
      ) {
        toast.error(res?.data?.message);
      } else {
        toast.error(res?.data?.message);
      }
    } catch (error) {
      toast.error(error as any);
    }
  };

  useEffect(() => {
    fetchContactUs();
  }, [page, perPage]);
  const handleChangePage = (
    event: React.ChangeEvent<unknown>,
    newPage: number
  ) => {
    setPage(newPage);
  };

  return (
    <div className="rounded-sm border border-stroke bg-white px-5 pt-6 pb-2.5 shadow-default dark:border-strokedark dark:bg-boxdark sm:px-7.5 xl:pb-1">
      <div className="max-w-full overflow-x-auto">
        <table className="w-full table-auto">
          <thead>
            <tr className="bg-gray-2 text-left dark:bg-meta-4">
              <th className="min-w-[100px] py-4 px-4 font-medium text-black dark:text-white xl:pl-11">
                First Name
              </th>
              <th className="min-w-[100px] py-4 px-4 font-medium text-black dark:text-white">
                Last Name
              </th>
              <th className="min-w-[100px] py-4 px-4 font-medium text-black dark:text-white">
                Email
              </th>
              <th className="py-4 px-4 font-medium text-black dark:text-white">
                Message
              </th>
              <th className="py-4 px-4 font-medium text-black dark:text-white">
                Action
              </th>
            </tr>
          </thead>
          <tbody>
            {error ? (
              <>
                <tr>
                  <td colSpan={5} className="py-8 px-4 text-center">
                    <div className="font-large text-black">{error}</div>
                  </td>
                </tr>
              </>
            ) : (
              <>
                {contactUsData.map((packageItem, key) => (
                  <tr key={key}>
                    <td className="border-b border-[#eee] py-5 px-4 pl-9 dark:border-strokedark xl:pl-11">
                      <h5 className="font-medium text-black dark:text-white">
                        {packageItem.first_name}
                      </h5>
                    </td>
                    <td className="border-b border-[#eee] py-5 px-4 dark:border-strokedark">
                      <p className="text-black dark:text-white">
                        {packageItem.last_name}
                      </p>
                    </td>
                    <td className="border-b border-[#eee] py-5 px-4 dark:border-strokedark">
                      <p className="text-black dark:text-white">
                        {packageItem.email}
                      </p>
                    </td>
                    <td className="border-b border-[#eee] py-5 px-4 dark:border-strokedark">
                      <p className="text-black dark:text-white">
                        {packageItem.message}
                      </p>
                    </td>
                    <td className="border-b border-[#eee] py-5 px-8 dark:border-strokedark">
                      <div className="flex items-center">
                        <button
                          className="hover:text-primary"
                          onClick={() => deleteContactUs(packageItem._id)}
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
                      </div>
                    </td>
                  </tr>
                ))}
              </>
            )}
          </tbody>
        </table>
        {contactUsData.length > 0 && (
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

export default ContactUs;
