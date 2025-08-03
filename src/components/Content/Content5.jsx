import React from "react";
import bg from "../asset/images/Retail.webp";
import ContentSection from "../common/ContentSection";


const Content5 = () => {
  return (
  <div>
    <ContentSection
    image={bg}
    mainTitle={
        <>
        Buy, sell, and store
        <br /> hundreds of <br /> cryptocurrencies
      </>
    }
    text="COINBASE"
    description={   <>
        From Bitcoin to Dogecoin, we make it easy to buy and <br />
        sell cryptocurrency. Protect your crypto with best in
        <br />
        class cold storage.
      </>}
      buttonText="Sign up"/>
  </div>
  );
};
export default Content5;
