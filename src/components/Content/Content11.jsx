import React from "react";
import bg from "../asset/images/0_4mVyVaU6yLa--GR_.webp";
import bg1 from "../asset/images/Replace_Bank.webp";
import bg2 from "../asset/images/Learn_Illustration_Ultimate_Guide_Bitcoin.webp";

const Content11 = () => {
  const cryptoArticles = [
    {
      title: "USDC: The digital dollar for the global crypto economy",
      description: "Coinbase believes crypto will be part of the solution for creating an open financial system that is both more efficient and more equitable. We co-founded the Centre Consortium in 2018 to invest in the build of USDC, and since then it has become the second largest stablecoin by market capitalization.",
      image: bg,
      link: "/usdc-digital-dollar"
    },
    {
      title: "Can crypto really replace your bank account?",
      description: "If you're a big enough fan of crypto, you've probably heard the phrase 'be your own bank' or the term 'bankless' — the idea being that crypto can offer more control over your financial future than traditional finance. But how much of your financial life really can be accomplished via crypto?",
      image: bg1,
      link: "/crypto-bank-replacement"
    },
    {
      title: "When is the best time to invest in crypto?",
      description: "Cryptocurrencies like Bitcoin can experience daily (or even hourly) price volatility. As with any kind of investment, volatility may cause uncertainty, fear of missing out, or fear of participating at all. When prices are fluctuating, how do you know when to buy?",
      image: bg2,
      link: "/best-time-to-invest"
    }
  ];

  return (
    <div className="py-16 bg-[#eef0f3]">
      <div className="px-4 mx-auto max-w-7xl">
        <div className="flex flex-wrap items-center justify-between mb-10">
          <div className="text-left">
            <h2 className="mb-3 text-3xl font-bold">New to crypto? Learn some crypto basics</h2>
            <p className="text-2xl text-gray-600">
              Beginner guides, practical tips, and market updates for first-timers, experienced investors, and everyone <br/> in between
            </p>
          </div>
          <div className="">
            <a
              href="/learn-more"
              className="px-6 py-3 font-semibold text-white transition-colors bg-blue-600 rounded-full hover:bg-blue-700"
            >
              Read more
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {cryptoArticles.map((article, index) => (
            <div key={index} className="flex flex-col h-full">
              <a 
                href={article.link} 
                className="flex flex-col h-full group"
              >
                <div className="mb-10 overflow-hidden rounded-lg h-44">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <h3 className="mb-3 text-3xl font-bold transition-colors duration-200 group-hover:text-blue-600">{article.title}</h3>
                <p className="text-sm text-gray-600">{article.description}</p>
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Content11;