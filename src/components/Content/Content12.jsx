import React from "react";
import bg from "../asset/images/tools.webp"
const Content12 = () => {
  return (
    <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
      <div className="flex flex-col items-center justify-center md:flex-row">
        <div className="p-10 m-10 md:w-1/2 md:mb-0">
          <h1 className="text-3xl text-gray-900 f-ont-semibold md:text-4xl">
            The freedom of crypto for everyone, everywhere
          </h1>
          <p className="mb-8 text-lg text-gray-700">
              We're committed to creating more economic freedom through accessible, safe, and secure financial tools for everyone.
            </p>
            <button className="px-8 py-3 font-medium text-white transition-colors bg-blue-600 rounded-full hover:bg-blue-700">
              Learn more
            </button>
        </div>
        <div className="md:w-1/2">
            <img 
              src={bg} 
              alt="tools"
              className="w-full object-fit h-96 md:h-[500px] lg:h-[600px]"
            />
          </div>
      </div>
    </div>
  );
};
export default Content12;
