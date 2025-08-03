import Card from "../common/Card"; 

import bg from "../asset/images/worldwide-2.svg";
import bg1 from "../asset/images/safe-2.svg";
import bg2 from "../asset/images/support-3.svg";
import bg3 from "../asset/images/economyGlobal-2.svg";

const Content10 = () => {
  const features = [
    {
      title: "The largest public crypto company",
      description: "We operate with financial transparency.",
      icon: (
        <div className="flex items-center justify-center w-20 h-20">
          <img 
            src={bg} 
            alt="Company icon" 
            className="w-20 h-20 object-fit"
          />
        </div>
      )
    },
    {
      title: "Your assets are protected",
      description: "Our risk management measures are designed to protect your assets.",
      icon: (
        <div className="flex items-center justify-center w-20 h-20">
          <img 
            src={bg1} 
            alt="Protection icon" 
            className="w-20 h-20 object-fit"
          />
        </div>
      )
    },
    {
      title: "Get the help you need, when you need it",
      description: "You can always contact our support team for quick solutions to your questions.",
      icon: (
        <div className="flex items-center justify-center w-20 h-20">
          <img 
            src={bg2} 
            alt="Support icon" 
            className="w-20 h-20 object-fit"
          />
        </div>
      )
    },
    {
      title: "Industry best practices",
      description: "Coinbase supports a variety of the most popular digital currencies.",
      icon: (
        <div className="flex items-center justify-center w-20 h-20">
          <img 
            src={bg3} 
            alt="Best practices icon" 
            className="w-20 h-20 object-fit"
          />
        </div>
      )
    }
  ];

  return (
    <div className="w-full px-6 py-16 mx-auto max-w-7xl">
      <div className="flex flex-col mb-12 md:flex-row md:justify-between md:items-center">
        <div className="max-w-2xl mb-8 md:mb-0">
          <h1 className="mb-4 text-4xl font-bold">The most trusted cryptocurrency exchange</h1>
          <p className="text-lg text-gray-600">
            We're the most trusted place for people and businesses to buy, sell, and manage crypto.
          </p>
        </div>
        <div>
          <button className="px-8 py-3 font-medium text-white transition-colors bg-blue-600 rounded-full hover:bg-blue-700">
            Sign up
          </button>
        </div>
      </div>

      <div className="flex flex-wrap mt-16 -mx-4 border-gray-50">
        {features.map((feature, index) => (
          <div key={index} className="w-full p-4 sm:w-1/2 lg:w-1/4">
            <Card
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Content10;