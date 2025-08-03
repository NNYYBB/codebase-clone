import React from "react";
import bg1 from "../asset/images/circles.webp";

const Content3 = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-white"> 
      <div className="flex flex-col w-full max-w-6xl md:flex-row"> 
        <div className="w-full md:w-1/2">
          <div className="flex flex-col items-start justify-center gap-6 p-10 text-left md:p-12"> 
            <h1 className="text-4xl font-semibold"> 
              Take control of your money
            </h1>
            <span className="text-5xl font-bold"> 
              Start your portfolio <br />
              Today and discover <br />
              crypto
            </span>
            <div className="flex flex-col justify-center w-full mt-6 space-y-4"> 
              <label htmlFor="email" className="text-lg font-semibold"> 
                Email address
              </label>
              <div className="flex items-center w-full"> 
                <input
                  id="email"
                  type="email"
                  placeholder="satoshi@nakamoto.com"
                  className="flex-grow px-4 py-3 border border-gray-300 rounded-lg"
                />
                <button className="ml-3 bg-[#0052ff] text-white px-6 py-3 rounded-full font-medium whitespace-nowrap"> 
                  Sign up
                </button>
              </div>
            </div>
          </div>
        </div>
        <div className="flex items-center justify-center w-full p-6 md:w-1/2"> 
          <div>
            <img src={bg1} alt="" className="object-cover w-full h-full" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Content3;