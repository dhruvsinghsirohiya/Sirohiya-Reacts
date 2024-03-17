import React from "react";
import Navbar from "./components/comman/navbar/Navbar";
import Home from "./components/pages/home/Home";

const Main = () => {
  return (
    <div className="container mx-auto">
      <Navbar />
      <Home />
    </div>
  );
};

export default Main;
