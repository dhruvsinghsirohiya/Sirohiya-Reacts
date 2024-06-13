import React from "react";
import "./index.css";

const GetInTouch = () => {
  return (
    <div className="  get-in-touch  py-6">
      <div className="w-[60%] mx-auto">
        <div className="uppercase text-center text-[35px] mb-4 font-semibold">
          Get in Touch
        </div>
        <div className="flex text-[#06052B] justify-between">
          <div className="flex w-[48%] flex-col ">
            <label htmlFor="name" className="font-semibold text-white mb-2 ">
              Your Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              className=" bg-input outline-none rounded-md p-2"
              placeholder="What's your good name ?"
              required
            />
          </div>
          <div className="flex w-[48%] flex-col">
            <label htmlFor="email" className="font-semibold text-white mb-2 ">
              Your Email
            </label>
            <input
              type="email"
              name="email"
              id="email"
              className=" bg-input rounded-md outline-none p-2"
              placeholder="What's your email address ?"
              required
            />
          </div>
        </div>
        <div className="w-full mt-6">
          <label htmlFor="message" className="font-semibold  ">
            Your Message
          </label>
          <textarea
            name="message"
            id="message"
            className="w-[100%] mt-2 p-2 outline-none bg-input h-[20vh] rounded-md "
            placeholder="What you want to say ?"
          ></textarea>
        </div>
        <div className="text-center mt-4 ">
          <button className="py-2 px-4 text-white rounded-lg bg-[#06052B] ">
            Submit
          </button>
        </div>
      </div>
    </div>
  );
};

export default GetInTouch;
