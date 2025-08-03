import {
  Activity,
  BookOpenCheck,
  ChevronDown,
  Handshake,
  Menu,
  X,
  UsersRound,
  Component,
  Info,
  Briefcase,
  Users,
  LifeBuoy,
  FileText,
  Shield
} from "lucide-react";
import { useState, useEffect } from "react";

import bg from "../asset/images/easyToUse-2.svg"
import bg1 from "../asset/images/fiat-2.svg"
import bg2 from "../asset/images/shield-3.svg"
import bg3 from "../asset/images/crypto101-3.svg"
import bg4 from "../asset/images/globalConnections-3.svg"
import bg5 from "../asset/images/coinbaseLogoNavigation-3.svg"
import bg6 from "../asset/images/walletLogoNavigation-3.svg"
import bg7 from "../asset/images/cardNavigation-4.svg"
import bg8 from "../asset/images/learningRewardsNavigation-4.svg"
const Navbar = () => {
  const [openDropdown, setOpenDropdown] = useState(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSmallScreen, setIsSmallScreen] = useState(false);

  useEffect(() => {
   
    const checkScreenSize = () => {
      setIsSmallScreen(window.innerWidth < 1024);
    };

  
    checkScreenSize();

    
    window.addEventListener("resize", checkScreenSize);


    return () => window.removeEventListener("resize", checkScreenSize);
  }, []);

  const handleDropdownToggle = (name) => {
    setOpenDropdown(openDropdown === name ? null : name);
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
   
    setOpenDropdown(null);
  };

  const navitems = [
    {
      name: "Cryptocurrencies",
      route: "/Cryptocurrencies",
      icon: <Activity color="#0052ff" />,
    },
    {
      name: "Learn",
      route: "/Learn",
      icon: <BookOpenCheck color="#0052ff" />,
      dropdownItems: [
        {
          name: "Tips & Tutorials",
          route: "/Learn/Tips&Tutorials",
          image: (
            <div className="p-2">
              <img src={bg} alt="Tips & Tutorials" className="w-6 h-6" />
            </div>
          ),
          description: "Guides for getting started",
        },
        {
          name: "Update the system",
          route: "/Learn/Updatesystem",
          image: (
            <div className="p-2 ">
              <img src={bg1} alt="Update system" className="w-6 h-6" />
            </div>
          ),
          description: "It's time to break the cycle",
        },
        {
          name: "Crypto Policy",
          route: "/Learn/CryptoPolicy",
          image: (
            <div className="p-2 ">
              <img src={bg2} alt="Crypto Policy" className="w-6 h-6" />
            </div>
          ),
          description: "Crypto moves America forward",
        },
        {
          name: "Crypto basics",
          route: "/Learn/cryptobasics",
          image: (
            <div className="p-2 ">
              <img src={bg3} alt="Easy to use" className="w-6 h-6" />
            </div>
          ),
          description: "Explaining the fundamentals",
        },
        {
          name: "Explore onchain",
          route: "/Learn/exploreOnchain",
          image: (
            <div className="p-2">
              <img src={bg4} alt="Explore onchain" className="w-6 h-6" />
            </div>
          ),
          description: "Go deeper in crypto",
        },
      ],
    },
    {
      name: "Individuals",
      route: "/individuals",
      icon: <UsersRound color="#0052ff" />,
      dropdownItems: [
        {
          name: "Buy and Sell",
          route: "/individuals/buyandsell",
          image: (
            <div className="p-2 ">
              <img src={bg5} alt="Buy and Sell" className="w-6 h-6" />
            </div>
          ),
          description: "Buy, sell, and use crypto",
        },
        {
          name: "Advanced",
          route: "/individuals/advanced",
          image: (
            <div className="p-2">
              <img src={bg6} alt="Advanced" className="w-6 h-6" />
            </div>
          ),
        },
        {
          name: "Wallet",
          route: "/individuals/wallet",
          image: (
            <div className="p-2 ">
              <img src={bg7} alt="Wallet" className="w-6 h-6" />
            </div>
          ),
          description: "Store your assets securely",
        },
        {
          name: "Earn",
          route: "/individuals/earn",
          image: (
            <div className="p-2">
              <img src={bg8} alt="Earn" className="w-6 h-6" />
            </div>
          ),
          description: "Stake your crypto and earn rewards",
        },
        {
          name: "Card",
          route: "/individuals/card",
          image: (
            <div className="p-2 ">
              <img src="" alt="Card" className="w-6 h-6" />
            </div>
          ),
          description: "Spend crypto,get cryto back",
        },
        {
          name: "Private",
          route: "/individuals/private",
          image: (
            <div className="p-2 ">
              <img src="" alt="Private" className="w-6 h-6" />
            </div>
          ),
          description: "For trusts, family offices,UHNWIs",
        },
        {
          name: "Learning rewards",
          route: "/individuals/learningrewards",
          image: (
            <div className="p-2 bg-green-100 rounded">
              <img src="" alt="Learning rewards" className="w-6 h-6" />
            </div>
          ),
          description: "Recieving crypto for completing tasks",
        },
        {
          name: "coinbase one",
          route: "/individuals/coinbaseone",
          image: (
            <div className="p-2 bg-blue-100 rounded">
              <img src="" alt="Coinbase One" className="w-6 h-6" />
            </div>
          ),
          description: "Get zero trading fees and more",
        },
        {
          name: "Onchain",
          route: "/individuals/onchain",
          image: (
            <div className="p-2 bg-blue-100 rounded">
              <img src="" alt="Onchain" className="w-6 h-6" />
            </div>
          ),
          description: "Dive into the world of onchain apps",
        },
      ],
    },
    {
      name: "Businesses",
      route: "/businesses",
      icon: <Handshake color="#0052ff" />,
      dropdownItems: [
        {
          name: "Institutional",
          route: "/businesses/institutional",
          image: (
            <div className="p-2 bg-blue-100 rounded">
              <img src="" alt="Institutional" className="w-6 h-6" />
            </div>
          ),
          description: "Solutions for institutional investors",
        },
        {
          name: "Exchange",
          route: "/businesses/exchange",
          image: (
            <div className="p-2 bg-blue-100 rounded">
              <img src="" alt="Exchange" className="w-6 h-6" />
            </div>
          ),
          description: "Spot markets for high-frequency trading",
        },
        {
          name: "Prime",
          route: "/businesses/prime",
          image: (
            <div className="p-2 bg-blue-100 rounded">
              <img src="" alt="Prime" className="w-6 h-6" />
            </div>
          ),
          description: "Integrated trading, finance, and custody",
        },
        {
          name: "International Exchange",
          route: "/businesses/internationalexchange",
          image: (
            <div className="p-2 bg-blue-100 rounded">
              <img src="" alt="International Exchange" className="w-6 h-6" />
            </div>
          ),
          description: "access perpertual futures markets",
        },
        {
          name: "Asset Listing",
          route: "/businesses/assetlisting",
          image: (
            <div className="p-2 bg-blue-100 rounded">
              <img src="" alt="Asset Listing" className="w-6 h-6" />
            </div>
          ),
          description: "List your asset on Coinbase",
        },
        {
          name: "Derivatives Exchange",
          route: "/businesses/derivativesexchange",
          image: (
            <div className="p-2 bg-blue-100 rounded">
              <img src="" alt="Derivatives Exchange" className="w-6 h-6" />
            </div>
          ),
          description: "Trade an accessible futures market ",
        },
        {
          name: "Government",
          route: "/businesses/government",
          image: (
            <div className="p-2 bg-blue-100 rounded">
              <img src="" alt="Government" className="w-6 h-6" />
            </div>
          ),
          description: "helping governments engage with crypto",
        },
        {
          name: "Staking",
          route: "/businesses/staking",
          image: (
            <div className="p-2 bg-blue-100 rounded">
              <img src="" alt="Staking" className="w-6 h-6" />
            </div>
          ),
          description: "Explore staking across our products",
        },
      ],
    },
    {
      name: "Developers",
      route: "/developers",
      icon: <UsersRound color="#0052ff" />,
      dropdownItems: [
        {
          name: "Developer Platform",
          route: "/developers/platform",
          image: (
            <div className="p-2 bg-blue-100 rounded">
              <img src="" alt="Developer Platform" className="w-6 h-6" />
            </div>
          ),
          description: "Developer tools and APIs",
        },
        {
          name: "Onramp",
          route: "/developers/onramp",
          image: (
            <div className="p-2 bg-blue-100 rounded">
              <img src="" alt="Onramp" className="w-6 h-6" />
            </div>
          ),
          description: "Secure fiat-to-crypto solutions",
        },
        {
          name: "Base",
          route: "/developers/base",
          image: (
            <div className="p-2 bg-blue-100 rounded">
              <img src="" alt="Base" className="w-6 h-6" />
            </div>
          ),
          description: "An Ethereum L2 to build onchain apps",
        },
        {
          name: "Staking",
          route: "/developers/staking",
          image: (
            <div className="p-2 bg-blue-100 rounded">
              <img src="" alt="Staking" className="w-6 h-6" />
            </div>
          ),
          description: "Staking validators and tooling",
        },
        {
          name: "Wallets",
          route: "/developers/wallets",
          image: (
            <div className="p-2 bg-blue-100 rounded">
              <img src="" alt="Wallets" className="w-6 h-6" />
            </div>
          ),
          description: "Enable the best wallet experience",
        },
        {
          name: "Onchainkit",
          route: "/developers/onchainkit",
          image: (
            <div className="p-2 bg-blue-100 rounded">
              <img src="" alt="Onchainkit" className="w-6 h-6" />
            </div>
          ),
          description: "Components for building onchain apps",
        },
      ],
    },
    {
      name: "Company",
      route: "/company",
      icon: <Component color="#0052ff" />,
      dropdownItems: [
        {
          name: "About",
          route: "/company/about",
          icon: (
            <div className="p-2 ">
              <Info size={16} className="text-black" />
            </div>
          ),
          description: "Powering the crypto economy",
        },
        {
          name: "Careers",
          route: "/company/careers",
          icon: (
            <div className="p-2 ">
              <Briefcase size={16} className="text-black" />
            </div>
          ),
          description: "Work with us",
        },
        {
          name: "Affliates",
          route: "/company/affliates",
          icon: (
            <div className="p-2">
              <Users size={16} className="text-black" />
            </div>
          ),
          description: "Help introduce the world to crypto",
        },
        {
          name: "Support",
          route: "/company/support",
          icon: (
            <div className="p-2 ">
              <LifeBuoy size={16} className="text-black" />
            </div>
          ),
          description: "Find answers to your questions",
        },
        {
          name: "Blog",
          route: "/company/blog",
          icon: (
            <div className="p-2 ">
              <FileText size={16} className="text-black" />
            </div>
          ),
          description: "Read the latest from Coinbase",
        },
        {
          name: "Secuirity",
          route: "/company/security",
          icon: (
            <div className="p-2">
              <Shield size={16} className="text-black" />
            </div>
          ),
          description: "The most trusted & secure",
        },
      ],
    },
  ];

  return (
    <div>
      <div className="absolute z-50 lg:hidden top-6 right-2 ">
        <button
          onClick={toggleMobileMenu}
          className="text-gray-700 focus:outline-none"
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {isMobileMenuOpen && isSmallScreen && (
        <div className="fixed inset-0 z-50 bg-white lg:hidden">
          <div className="flex items-center justify-between p-4 border-b">
            <button onClick={toggleMobileMenu}>
              <X size={24} className="text-gray-700" />
            </button>
          </div>
          <div className="h-full p-4 overflow-y-auto">
            {navitems.map((item, index) => (
              <div key={index} className="mb-4">
                <div
                  className="flex items-center justify-between py-2 border-b"
                  onClick={() =>
                    item.dropdownItems && handleDropdownToggle(item.name)
                  }
                >
                  <div className="flex items-center">
                    {item.icon && <span className="mr-3">{item.icon}</span>}
                    <span className="font-medium">{item.name}</span>
                  </div>
                  {item.dropdownItems && (
                    <ChevronDown
                      size={20}
                      className={`transition-transform ${
                        openDropdown === item.name ? "rotate-180" : ""
                      }`}
                    />
                  )}
                </div>
                {item.dropdownItems && openDropdown === item.name && (
                  <div className="mt-2 ml-6 space-y-3">
                    {item.dropdownItems.map((dropdownItem, idx) => (
                      <a
                        key={idx}
                        href={dropdownItem.route}
                        className="flex items-center p-2 rounded-md hover:bg-gray-50"
                      >
                        <div className="flex shrink-0">
                          {item.name === "Company" 
                            ? dropdownItem.icon 
                            : dropdownItem.image}
                        </div>
                        <div className="ml-3">
                          <p className="text-sm font-medium text-gray-900">
                            {dropdownItem.name}
                          </p>
                          {dropdownItem.description && (
                            <p className="mt-1 text-xs text-gray-500">
                              {dropdownItem.description}
                            </p>
                          )}
                        </div>
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="hidden space-x-6 lg:flex">
        {navitems.map((item, index) => (
          <div key={index} className="relative group">
            <button
              className="flex items-center text-gray-700 hover:text-black"
              onClick={() =>
                item.dropdownItems && handleDropdownToggle(item.name)
              }
            >
              {item.name}
            </button>
            {item.dropdownItems && openDropdown === item.name && (
              <div className="absolute left-0 z-10 m-10 bg-white rounded-lg shadow-lg w-max">
                <div className="grid grid-cols-2 gap-4 p-6">
                  {item.dropdownItems.map((dropdownItem, idx) => (
                    <a
                      key={idx}
                      href={dropdownItem.route}
                      className="flex items-center p-2 text-gray-700 rounded-md hover:bg-gray-50"
                    >
                      <div className="flex shrink-0">
                        {item.name === "Company" 
                          ? dropdownItem.icon 
                          : dropdownItem.image}
                      </div>
                      <div className="ml-4">
                        <p className="text-base font-medium text-gray-900">
                          {dropdownItem.name}
                        </p>
                        {dropdownItem.description && (
                          <p className="mt-1 text-sm text-gray-500">
                            {dropdownItem.description}
                          </p>
                        )}
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Navbar;