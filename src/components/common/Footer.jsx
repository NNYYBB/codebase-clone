import { Globe } from "lucide-react";
import React from "react";

const Content13 = () => {
  return (
    <div className="font-sans">
      <div className="w-full py-16 text-white bg-[#1e2025]">
        <div className="flex flex-col items-center justify-between max-w-6xl px-6 mx-auto md:flex-row">
          <div className="mb-8 md:w-1/2 md:mb-0">
            <h1 className="p-6 mb-4 text-3xl font-semibold">
              Start your portfolio
              <br /> today
            </h1>
          </div>
          <div className="md:w-1/2">
            <p className="mb-6 whitespace-nowrap">
              Sign up for a Coinbase account today and see what the world of
              decentralized finance can do for
              <br /> you.
            </p>
            <button className="px-8 py-3 font-medium text-gray-900 transition-colors bg-white rounded-full hover:bg-gray-100">
              Sign up
            </button>
          </div>
        </div>
      </div>

      <div className="w-full py-16 bg-white ">
        <div className="flex justify-between max-w-6xl px-6 m-20 mx-auto ">
          <div className="">
            <div className="mb-4 text-3xl font-bold text-[#3978ff] ">
              coinbase
            </div>
            <div className="text-gray-500 text-md">
              © 2025 Coinbase
              <div className="mt-2 text-md">
                <span className="mr-2">Blog</span>
                <span className="mx-2">•</span>
                <span className="ml-2">X</span>
                <span className="mx-2">•</span>
                <span className="ml-2">Facebook</span>
              </div>
            </div>
            <div className="flex items-center mt-4 text-gray-500 text-md">
              <span className="mr-2">
                <button>
                  <Globe size={12} color="black" />
                </button>
              </span>
              <span className="mr-4">Global</span>
              <span>|</span>
              <span className="ml-4">English</span>
            </div>
          </div>

          <div className="flex justify-between w-full max-w-4xl px-6 mx-auto ml-40 md:gap-x-20">
         
              <div>
                <h3 className="mb-4 font-medium">Company</h3>
                <ul className="space-y-3 text-gray-600 whitespace-nowrap">
                  <li>About</li>
                  <li>Careers</li>
                  <li>Affiliates</li>
                  <li>Blog</li>
                  <li>Press</li>
                  <li>Security</li>
                  <li>Investors</li>
                  <li>Vendors</li>
                  <li>Legal & privacy</li>
                  <li>Cookie policy</li>
                  <li>Cookie preferences</li>
                  <li>Do Not Share My Personal Information</li>
                </ul>
                <h3 className="mt-8 mb-4 font-medium ">Learn</h3>
                <ul className="space-y-3 text-gray-600 whitespace-nowrap">
                  <li>Explore</li>
                  <li>COinbase Bytes newsletter</li>
                  <li>Crypto basics</li>
                  <li>Tips & tutorials</li>
                  <li>Crypto glossary</li>
                  <li>Market updates</li>
                  <li>What is Bitcoin?</li>
                  <li>What is crypto?</li>
                  <li>What is a blockchain</li>
                  <li>How to set up a crypto wallet</li>
                  <li>How to send crypto</li>
                  <li>Taxes</li>
                </ul>
              </div>

              <div>
                <h3 className="mb-4 font-medium">Individuals</h3>
                <ul className="space-y-3 text-gray-600">
                  <li>Buy & sell</li>
                  <li>Earn free crypto</li>
                  <li>Wallet</li>
                  <li>Card</li>
                  <li>Coinbase One</li>
                </ul>

                <h3 className="mt-8 mb-4 font-medium">Businesses</h3>
                <ul className="space-y-3 text-gray-600">
                  <li>Institutional</li>
                  <li>Prime</li>
                  <li>Listings</li>
                  <li>Commerce</li>
                  <li>Derivatives Exchange</li>
                </ul>

                <h3 className="mt-8 mb-4 font-medium">Developers</h3>
                <ul className="space-y-3 text-gray-600">
                  <li>Developer Platform</li>
                  <li>Base</li>
                  <li>Staking</li>
                  <li>Onramp</li>
                  <li>Wallets</li>
                  <li>Wallet SDK</li>
                  <li>Coinbase App</li>
                  <li>Exchange API</li>
                  <li>Prime API</li>
                  <li>Base Node</li>
                  <li>OnchainKit</li>
                </ul>
              </div>

              <div className="md:col-span-2">
                <h3 className="mb-4 font-medium">Support</h3>
                <ul className="space-y-3 text-gray-600">
                  <li>Help center</li>
                  <li>Contact us</li>
                  <li>Create account</li>
                  <li>ID verification</li>
                  <li>Account information</li>
                  <li>Payment methods</li>
                  <li>Account access</li>
                  <li>Supported crypto</li>
                  <li>Status</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
     
    </div>
  );
};

export default Content13;
