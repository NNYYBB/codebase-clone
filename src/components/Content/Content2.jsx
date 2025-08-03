
import Card from "../common/Card"; 
import bg from "../asset/images/bitcoin.png";
import bg1 from "../asset/images/ethereum.png";
import bg2 from "../asset/images/xrp.png";
import bg3 from "../asset/images/tether.png";
import bg4 from "../asset/images/solana.png";
import bg5 from "../asset/images/usdc.png";

const Content2 = () => {
  const cards = [
    {
      id: 1,
      name: "Bitcoin",
      image: bg,
      price: "GHS 1,304,447.18",
      change: "0.15%",
      isPositive: false,
      route: "/crypto/bitcoin",
    },
    {
      id: 2,
      name: "Ethereum",
      image: bg1,
      price: "GHS 30,988.35",
      change: "3.35%",
      isPositive: true,
      route: "/crypto/ethereum",
    },
    {
      id: 3,
      name: "Tether",
      image: bg3,
      price: "GHS 15.49",
      change: "0.01%",
      isPositive: true,
      route: "/crypto/tether",
    },
    {
      id: 4,
      name: "XRP",
      image: bg2,
      price: "GHS 37.01",
      change: "0.15%",
      isPositive: false,
      route: "/crypto/xrp",
    },
    {
      id: 5,
      name: "Solana",
      image: bg4,
      price: "GHS 2,023.66",
      change: "5.82%",
      isPositive: true,
      route: "/crypto/solana",
    },
    {
      id: 6,
      name: "USDC",
      image: bg5,
      price: "GHS 15.49",
      change: "0.00%",
      isNeutral: true,
      route: "/crypto/usdc",
    },
  ];

  return (
    <div className="bg-[#f5f8ff] mt-2 flex flex-col md:flex-row justify-between items-center p-6 min-h-screen w-full">
      <div className="w-full md:w-1/2">
        <div className="flex flex-col items-start justify-center gap-4 p-6 text-left md:p-12">
          <h1 className="text-3xl font-semibold md:text-4xl">
            Explore crypto like Bitcoin,
            <br />
            Ethereum, and Dogecoin
          </h1>
          <span className="text-xl font-semibold md:text-3xl">
            Simply and securely buy, sell and manage <br />
            hundreds of cryptocurrencies.
          </span>

          <button className="bg-[#0052ff] text-white px-6 py-4 rounded-full text-lg mt-6 hover:bg-blue-600 transition-colors">
            See more assets
          </button>
        </div>
      </div>

      <div className="w-full p-6 md:w-1/2 ">
        <div className="flex mb-6 space-x-4">
          <button className="px-6 py-4 font-sans font-bold text-white transition-colors bg-gray-800 rounded-full hover:bg-gray-900">
            Tradable
          </button>
          <button className="px-6 py-4 font-sans font-bold transition-colors bg-gray-100 rounded-full hover:bg-gray-200">
            Top gainers
          </button>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3">
          {cards.map((crypto) => (
            <Card
              key={crypto.id}
              to={crypto.route}
              cryptoData={crypto}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Content2;