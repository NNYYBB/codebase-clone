import React from "react";

const Content9 = () => {
  return (
    <div className="bg-[#0052ff] w-full h-auto py-10">
      <div className="px-6 mx-6">
        <div className="flex items-center justify-center mb-12 text-white">
          <span className="mr-20 font-serif text-4xl font-medium">
            Get started in a few minutes
          </span>
          <div className="flex flex-col max-w-md ml-20">
            <span className="text-lg whitespace-nowrap">
              Create an account, link your bank account, and start buying &
              <br />
              selling.
            </span>
            <button className="px-5 py-2 mt-6 font-medium text-black bg-white rounded-full whitespace-nowrap w-fit">
              Create account
            </button>
          </div>
        </div>

        <div className="flex justify-center gap-20 pt-3 text-white ">
          <div className="flex flex-col border-s">
            <span className="ml-3 font-medium text-8xl ">$145B</span>
            <span className="mt-1 ml-3 text-sm ">QUARTERLY VOLUME TRADED</span>
          </div>

          <div className="flex flex-col border-s">
            <span className="ml-3 font-medium text-8xl">100+</span>
            <span className="mt-2 ml-3 text-sm ">COUNTRIES SUPPORTED</span>
          </div>

          <div className="flex flex-col border-s">
            <span className="ml-3 font-medium text-8xl">$130B</span>
            <span className="mt-1 ml-3 text-sm">ASSETS ON PLATFORM</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Content9;
