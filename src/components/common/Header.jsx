import React from "react";
import { Globe } from "lucide-react";
import Navbar from "../common/Navbar";
import { useState, useEffect } from "react";

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [, setIsSmallScreen] = useState(false);

  useEffect(() => {
    const checkScreenSize = () => {
      setIsSmallScreen(window.innerWidth < 1024);
    };

    checkScreenSize();

    window.addEventListener("resize", checkScreenSize);

    return () => window.removeEventListener("resize", checkScreenSize);
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <header className="sticky top-0 flex items-center justify-center w-full p-4 font-bold bg-white border-b">
      <div className="text-[#2c70ff] font-bold text-3xl">coinbase</div>

      <div className="flex items-center justify-center px-10">
        <Navbar />
      </div>

      <div className="flex items-center">
        <div className="items-center hidden mr-4 space-x-2 lg:flex">
          <button className="text-gray-700 rounded-full bg-[#eef0f3] px-2 py-2 flex items-center">
            <Globe size={20} />
          </button>
          <button className="font-medium text-gray-700 rounded-full bg-[#eef0f3] px-4 py-2  ">
            Sign in
          </button>
        </div>
        <button className="text-gray-700 lg:hidden"></button>
        <button className="bg-[#0052ff] text-white px-4 py-2 rounded-full font-medium mr-10 ">
          Sign up
        </button>
      </div>
    </header>
  );
};

export default Header;
