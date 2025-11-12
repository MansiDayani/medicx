import React from "react";

function WhyChooseUs() {
  const whyChooseUs = [
    {
      id: 1,
      count: "32 Million+",
      imageSrc: "./static/why_choose_us/family.svg",
      description: "Registered users as of Mar 31, 2",
    },
    {
      id: 2,
      count: "36 Million+",
      imageSrc: "./static/why_choose_us/deliveryBoy.svg",
      description: "Orders on Pharmeasy till",
    },
    {
      id: 3,
      count: "99000+",
      imageSrc: "./static/why_choose_us/pincodeServed.svg",
      description: "Unique items sold last 3 months",
    },
    {
      id: 4,
      count: "19500+",
      imageSrc: "./static/why_choose_us/locationMarker.svg",
      description: "Pin codes serviced last 3 months",
    },
  ];
  return (
    <div className="w-full px-6 pt-24">
      <div className="bg-stone-100">
        <h1 className="px-4 sm:px-6 lg:px-8 py-6 md:py-10 text-3xl font-extrabold text-gray-900 dark:text-white md:text-5xl lg:text-4xl">
          <span className="text-black">Why Choose Us?</span>
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 md:px-6 lg:px-12 gap-6">
          {whyChooseUs.map((item, index) => (
            <div key={index} className="flex flex-col items-center">
              <div className="mb-6 rounded-lg p-4">
                <img
                  src={item.imageSrc}
                  alt="image"
                  className="w-full sm:w-18 sm:h-20 h-full object-cover"
                />
              </div>
              <div className="text-base font-bold text-center pb-8">
                <h2 className="text-lg font-bold text-gray-900">
                  {item.count}
                </h2>
                <p className="mt-1 text-base text-gray-700">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default WhyChooseUs;
