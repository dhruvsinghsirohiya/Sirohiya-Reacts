import React from "react";

const About = () => {
  const data = {
    name: "Dhruv Singh Sirohiya",
    email: "dhruvsinghsirohiyaofficial@gmail.com",
    phone: "+91 97836 21905",
    birthday: "21 July 2003",
    address: "Dausa, Rajasthan, India",
  };

  return (
    <div id="about" className="w-full py-20 px-4">
      <div id="contact" className="container mx-auto flex flex-col lg:flex-row gap-12 items-center justify-between">
        {/* Left */}
        <div className="w-full lg:w-[55%] text-center lg:text-left">
          <div className="text-xl sm:text-2xl py-2 text-gray-400">About Me</div>
          <div className="text-3xl sm:text-4xl lg:text-5xl py-2 text-gray-200 font-bold leading-tight">
            Creator of <span className="text-yellow-500">Sirohiya Reacts</span>
          </div>
          <p className="text-gray-400 py-4 text-base sm:text-lg leading-relaxed">
            Hi, I’m <span className="text-yellow-500 font-semibold">{data.name}</span>, a passionate content creator and MERN stack developer.
            I create funny reactions, memes, and trending Instagram/Youtube shorts.
          </p>
        </div>

        {/* Right */}
        <div className="w-full lg:w-[40%] flex justify-center">
          <div className="w-full sm:w-[90%] md:w-[80%] border border-gray-600 hover:border-yellow-500 px-6 sm:px-8 py-6 rounded-xl transition-transform duration-500 transform hover:scale-105 bg-[#111] shadow-lg">
            <div className="text-center mb-6 text-xl sm:text-2xl font-semibold text-white">
              Contact With Me
            </div>
            <div className="space-y-4 text-sm sm:text-base">
              <div><span className="text-gray-400 font-semibold">Name:</span> <span className="text-yellow-500">{data.name}</span></div>
              <div><span className="text-gray-400 font-semibold">Email:</span> <a href={`mailto:${data.email}`} className="text-yellow-500 hover:underline">{data.email}</a></div>
              <div><span className="text-gray-400 font-semibold">Whatsapp:</span> <a href={`https://wa.me/${data.phone.replace(/[^0-9]/g, "")}`} target="_blank" rel="noopener noreferrer" className="text-yellow-500 hover:underline">{data.phone}</a></div>
              <div><span className="text-gray-400 font-semibold">Birthday:</span> <span className="text-yellow-500">{data.birthday}</span></div>
              <div><span className="text-gray-400 font-semibold">Address:</span> <span className="text-yellow-500">{data.address}</span></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
