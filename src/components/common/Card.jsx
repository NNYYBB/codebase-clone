import React from "react";
import { Link } from "react-router-dom";
import { ArrowUp, ArrowDown, Circle } from "lucide-react";

const Card = ({
  className = "",
  children,

  cryptoData,

  icon,
  title,
  description,

  to,
  onClick,
}) => {
  const isCryptoCard = !!cryptoData;

  const baseCardClasses =
    "bg-white rounded-lg shadow-md transition-all duration-300 h-full";

  const cryptoCardClasses =
    "flex flex-col p-8 border border-gray-100 hover:shadow-xl rounded-xl h-64";
  const featureCardClasses = "p-8";

  const cardClasses = `${baseCardClasses} ${
    isCryptoCard ? cryptoCardClasses : featureCardClasses
  } ${className}`;

  const renderCryptoContent = () => {
    if (!cryptoData) return null;

    return (
      <>
        <div className="flex flex-col mb-6">
          <div className="flex items-center justify-center w-16 h-16 mb-4 rounded-full">
            <img
              src={cryptoData.image}
              alt={cryptoData.name}
              className="object-contain w-14 h-14"
            />
          </div>
          <div className="">
            <div className="mb-2 text-xl font-bold">{cryptoData.name}</div>
            <div className="text-lg font-semibold text-gray-500">
              {cryptoData.price}
            </div>
          </div>
        </div>
        <div
          className={`flex mt-auto ${
            cryptoData.isNeutral
              ? "text-gray-500"
              : cryptoData.isPositive
              ? "text-green-500"
              : "text-red-600"
          } text-xl`}
        >
          {cryptoData.isPositive ? (
            <ArrowUp className="w-5 h-5" />
          ) : cryptoData.isNeutral ? (
            <Circle className="w-5 h-5 fill-current" />
          ) : (
            <ArrowDown className="w-5 h-5" />
          )}
          <span className="font-bold">{cryptoData.change}</span>
        </div>
      </>
    );
  };

  const renderFeatureContent = () => {
    if (!title && !description && !icon) return null;

    return (
      <>
        {icon && <div className="w-16 h-16 mb-8">{icon}</div>}
        {title && <h3 className="mb-4 font-serif text-3xl">{title}</h3>}
        {description && <p className="text-gray-600">{description}</p>}
      </>
    );
  };

  if (to) {
    return (
      <Link
        to={to}
        className={`cursor-pointer ${cardClasses}`}
        onClick={onClick}
      >
        {isCryptoCard ? renderCryptoContent() : renderFeatureContent()}
        {children}
      </Link>
    );
  }

  return (
    <div className={cardClasses} onClick={onClick}>
      {isCryptoCard ? renderCryptoContent() : renderFeatureContent()}
      {children}
    </div>
  );
};

export default Card;
