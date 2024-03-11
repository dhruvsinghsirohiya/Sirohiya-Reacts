import React from "react";
import Main from "./Main";
import Shery from "sheryjs";

const App = () => {
  Shery.mouseFollower();

  return (
    <div className="bg-black text-white">
      <Main />
    </div>
  );
};

export default App;
