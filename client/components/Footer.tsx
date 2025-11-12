import React from "react";

const Footer = () => {
  const sections = [
    {
      title: "Our Services",
      items: ["Order Medicine", "Healthcare Products"],
    },
    {
      title: "Featured Categories",
      items: [
        "Top Products",
        "Elderly care",
        "Healthcare devices",
        "Personal care",
        "Skin care",
        "Sexual wellness",
        "Mother and baby care",
        "Fitness supplements",
        "Diabetic care",
        "Winter store",
      ],
    },
    {
      title: "Policy Info",
      items: [
        "Editional Policy",
        "Privacy Policy",
        "Terms and Condition",
        "Customer support Policy",
      ],
    },
    {
      title: "Company",
      items: ["About us", "Blog", "Sell at Medicx"],
    },
  ];

  return (
    <footer className="bg-white px-8 text-black dark:bg-neutral-600 dark:text-black lg:text-left border-y-2">
      <div className="mt-12 flex mb-12 grid md:grid-cols-4 gap-8 xl:col-span-2 justify-center">
        {sections.map((section, index) => (
          <div key={index} className="col-12 md:col-4">
            <h3 className="collapsible text-sm text-left font-semibold text-black tracking-wider uppercase">
              {section.title} 
              <span className="float-right text-black hover:text-gray-500 md:hidden"></span>
            </h3>
            <ul
              x-show="open"
              x-transition
              role="list"
              className="block content mt-4 space-y-4 text-left text-black"
            >
              {section.items.map((item, itemIndex) => (
                <li key={itemIndex}>
                  <a target="_blank" className="text-base hover:text-gray-900">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </footer>
  );
};

export default Footer;
