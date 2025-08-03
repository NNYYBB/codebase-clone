import React from "react";
import bg from "../asset/images/cb-banner.webp";
const content4 = () => {
  return (
    <div className="relative ">
      <img
        src={bg}
        alt="cb-banner"
        className="object-cover w-full  h-[450px]"
      />
      <div className="bg-[#1e2025] absolute top-0 w-full flex items-center p-10 text-white justify-evenly flex-col  ">
        <div className="flex items-center ">
          <p className="mr-10 text-4xl">
            USDC is the dollar for the <br />
            digital age
          </p>
          <div className="m-2 text-2xl ">
            <p>
              USDC gives you 24/7 access to payments and financial services.
              Trade,spend, and send <br />
              faster and more effciently
            </p>
            <button className="px-6 py-3 mt-10 text-black bg-white rounded-full">
              Learn more
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
export default content4;
