import React, { useState } from "react";
import Layout from "../components/layout";
import ContactUsApiServices from "../helpers/apis/contactUsApiServices";

const ContactUs = () => {
  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    try {
      const response = await ContactUsApiServices.contactUs(formData as any);
      setFormData({
        first_name: "",
        last_name: "",
        email: "",
        subject: "",
        message: "",
      });
    } catch (error) {
      console.error("Error:", error);
    }
  };
  return (
    <Layout>
      <section
        className="flex items-center py-16 font-poppins"
        style={{
          backgroundImage: `url(/slider/banner4.jpg)`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="justify-center flex-1 max-w-6xl px-4 py-4 mx-auto lg:py-6 md:px-6 z-10">
          <div className="max-w-2xl px-3 py-6 mx-auto rounded shadow dark:bg-gray-700 bg-gray-50">
            <div className="flex justify-center p-4 mx-10 mb-6 text-gray-100 bg-blue-500 rounded-md -mt-14 ">
              <h2 className="text-lg font-semibold text-center md:text-2xl">
                Contact us
              </h2>
            </div>
            <div className="mt-8">
              <form action="" onSubmit={handleSubmit}>
                <div className="flex flex-wrap mb-6">
                  <div className="w-full px-3 md:w-1/2 md:mb-0">
                    <label
                      htmlFor="first_name"
                      className="block mb-2 font-bold text-gray-700 uppercase dark:text-gray-400"
                    >
                      First Name
                    </label>
                    <input
                      type="text"
                      id="first_name"
                      name="first_name"
                      placeholder="First name"
                      required
                      value={formData.first_name}
                      onChange={handleChange}
                      className="block w-full px-4 py-3 mb-3 leading-tight text-gray-700 border rounded bg-gray-50 lg:mb-0 dark:text-gray-400 dark:border-gray-800 dark:bg-gray-800 "
                    />
                  </div>
                  <div className="w-full px-3 md:w-1/2 md:mb-0">
                    <label
                      htmlFor="last_name"
                      className="block mb-2 font-bold text-gray-700 uppercase dark:text-gray-400"
                    >
                      Last Name
                    </label>
                    <input
                      type="text"
                      id="last_name"
                      name="last_name"
                      placeholder="Last name"
                      required
                      value={formData.last_name}
                      onChange={handleChange}
                      className="block w-full px-4 py-3 mb-3 leading-tight text-gray-700 border rounded bg-gray-50 dark:placeholder-gray-500 lg:mb-0 dark:text-gray-400 dark:border-gray-800 dark:bg-gray-800 "
                    />
                  </div>
                </div>
                <div className="px-3 mb-6">
                  <label
                    htmlFor="firstname"
                    className="block mb-2 font-bold text-gray-700 uppercase dark:text-gray-400"
                  >
                    Email
                  </label>
                  <input
                    type="text"
                    id="email"
                    name="email"
                    placeholder="Enter email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="block w-full px-4 py-3 mb-3 leading-tight text-gray-700 border rounded bg-gray-50 dark:placeholder-gray-500 dark:text-gray-400 dark:border-gray-800 dark:bg-gray-800 "
                  />
                </div>
                <div className="px-3 mb-6">
                  <label
                    htmlFor="firstname"
                    className="block mb-2 font-bold text-gray-700 uppercase dark:text-gray-400"
                  >
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    placeholder="Enter subject"
                    required
                    value={formData.subject}
                    onChange={handleChange}
                    className="block w-full px-4 py-3 mb-3 leading-tight text-gray-700 border rounded bg-gray-50 dark:placeholder-gray-500 dark:text-gray-400 dark:border-gray-800 dark:bg-gray-800 "
                  />
                </div>
                <div className="px-3 mb-6">
                  <label
                    htmlFor="firstname"
                    className="block mb-2 font-bold text-gray-700 uppercase dark:text-gray-400"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    placeholder="Describe your problem"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    className="block w-full px-4 leading-tight text-gray-700 border rounded bg-gray-50 dark:placeholder-gray-500 py-7 dark:text-gray-400 dark:border-gray-800 dark:bg-gray-800 "
                  ></textarea>
                </div>
                <div className="px-3">
                  <div className="flex justify-center">
                    <button className="px-4 py-2 font-medium text-gray-100 bg-blue-500 rounded shadow hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-700">
                      Send Message
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
          {/* <div className="absolute top-0 right-0 ">
                <img src="https://i.postimg.cc/zvM1b31v/2807710.jpg" alt="" className="object-cover w-1/2 h-1/2"/>
            </div>  */}
        </div>
      </section>
    </Layout>
  );
};

export default ContactUs;
