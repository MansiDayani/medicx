import React from "react";
import SlickSlider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const Slider = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
  };

  const slidesData = [
    {
      image: "./slider/banner2.jpg",
      title: "Medical and Healthcare",

      description:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500",
    },
    {
      image: "./slider/banner1.jpg",
      title: "Online Medicine Store",

      description:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500",
    },

    {
      image: "./slider/banner4.jpg",
      title: "Online Pharmacy",
      description:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500",
    },
    {
      image: "./slider/banner3.jpg",
      title: "Order Medicine Online",
      description:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500",
    },
  ];

  return (
    <SlickSlider {...settings} className="overflow-hidden">
      {slidesData.map((slide, index) => (
        <div
          key={index}
          className="relative h-screen"
          style={{ position: "relative" }}
        >
          <img
            src={slide.image}
            alt={`Slider Image ${index + 1}`}
            className="w-full h-full object-cover filter"
          />
          <div className="absolute top-0 left-0 w-full h-full bg-black bg-opacity-70"></div>
          <div className="absolute top-0 left-0 w-full h-full flex items-center justify-center text-white text-center">
            <div>
              <h1 className="text-4xl font-bold mb-4 pb-5">{slide.title}</h1>
              <p className="text-sm">{slide.description}</p>
            </div>
          </div>
        </div>
      ))}
    </SlickSlider>
  );
};

export default Slider;
