import React from "react";
import Footer from "../Footer";
import Header from "../Header";
import ShopByCategories from "./ShopByCategories";
import Slider from "./Slider";
import AboutUs from "./AboutUs";
import WhyChooseUs from "./WhyChooseUs";

const HomePage = () => {
  return (
    <div>
      <Header />
      <Slider />
      <ShopByCategories />
      <WhyChooseUs />
      <AboutUs />
      <Footer />
    </div>
  );
};

export default HomePage;
