import React from "react";

const About = () => {
  const randomData = {
    name: "Dhruv SIngh Sirohiya",
    email: "dhruvsinghsirohiyaoffical@gmail.com",
    phone: "+919783621905",
    birthday: "21-07-2003",
    address: " Dausa, Rajasthan, India",
  };
  return (
    <div id="about" className="w-full py-24">
      <div className="container gap-10 flex justify-between mx-auto">
        <div className="w-[52%]">
          <div className="text-[25px] py-3  text-gray-500">Introduction</div>
          <div className="text-[40px] py-2 text-gray-300 leading-10 font-semibold">
            MernStack Developer
          </div>
          <p className="text-gray-500 py-2">
            I am a web developer. My focus is on designing and developing
            websites that look great and work well. I am skilled in a range
            programming languages and platforms, including HTML, CSS,
            JavaScript, Bootstrap, JQuery plugins, Tailwind CSS, React.JS,
            Node.JS, Express.JS, Mongo DB. I enjoy working with other web
            developers and designers to make websites that match websites that
            match the client's brand and business objectives. My goal is to
            create websites that are both visually appealing and easy to use. I
            take pride in exceeding client expectations and delivering projects
            on time. If you are looking for a web developer with skills and
            experience, please feel free to get in touch with me.
          </p>
        </div>
        <div className="w-[45%] flex justify-center items-center">
          <div className="border border-gray-500 hover:border-white px-8 py-3 rounded-xl transition-transform duration-500 transform hover:scale-105">
            <div className="rounded overflow-hidden shadow-lg bg-transparent">
              <div className="px-6 py-4">
                <div className="text-center mb-6 text-[22px] font-semibold">
                  Contact with me
                </div>
                <div className="mb-4">
                  <div className="text-gray-300 text-sm font-bold mb-2">
                    Name:{" "}
                    <span className="text-blue-500 cursor-pointer">
                      {randomData.name}
                    </span>
                  </div>
                </div>
                <div className="mb-4">
                  <div className="text-gray-300 text-sm font-bold mb-2">
                    Email:{" "}
                    <span className="text-blue-500 cursor-pointer">
                      <a href="mailto:dhruvsinghsirohiyaoffical@gmail.com">
                        {" "}
                        {randomData.email}
                      </a>
                    </span>
                  </div>
                </div>
                <div className="mb-4">
                  <div className="text-gray-300 text-sm font-bold mb-2">
                    Whatsapp No. :{" "}
                    <span className="text-blue-500 cursor-pointer">
                      {randomData.phone}
                    </span>
                  </div>
                </div>
                <div className="mb-4">
                  <div className="text-gray-300 text-sm font-bold mb-2">
                    Birthday:{" "}
                    <span className="text-blue-500 cursor-pointer">
                      {randomData.birthday}
                    </span>
                  </div>
                </div>
                <div className="mb-4">
                  <div className="text-gray-300 text-sm font-bold mb-2">
                    Address:{" "}
                    <span className="text-blue-500 cursor-pointer">
                      {randomData.address}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
