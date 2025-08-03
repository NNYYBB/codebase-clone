import React from "react";
import coinbaseLogo from "../asset/images/coinbaseLogoNavigation-3.svg";

const ContentSection = ({ 
  image, 
  mainTitle, 
  description, 
  text,
  buttonText 
}) => {
  return (
    <div>
        <div className="flex items-center justify-center min-h-screen m-12">
        <div>
          <img
            src={image}
            alt="Section content"
            className="w-[100%] h-[100%] md:w-[60%] object-fit ml-40"
          />
        </div>
        <div className="flex flex-col items-start justify-center w-[50%] h-[80%] px-4 py-4">
          <div className="flex items-center justify-center mr-20">
            <img 
              src={coinbaseLogo} 
              alt="Coinbase Logo" 
              className="size-10 object-fit" 
            />
            <span className="ml-2 font-serif text-lg">{text}</span>
          </div>
          <p className="mt-10 text-4xl font-bold">
            {mainTitle}
          </p>
          <span className="mt-10 font-semibold text-md">
            {description}
          </span>
          <button className="mr-3 bg-[#0052ff] text-white px-6 py-3 rounded-full font-medium whitespace-nowrap mt-10">
            {buttonText}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ContentSection;