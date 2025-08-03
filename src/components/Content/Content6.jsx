import ContentSection from "../common/ContentSection";
import bg from "../asset/images/Advanced.png";

const Content6 = () => {
  return (
    <div>
      <ContentSection
        image={bg}
        mainTitle={
          <>
            Powerful tools, designed <br />
            for the advanced trader
          </>
        }
        text="ADVANCED"
        description={
          <>
            Powerful analytical tools with the safety and security of Coinbase
            deliver <br /> the ultimate trading experience. Tap into sophiscated
            charting <br />
            capabilities,real- time order books, and deep liquidity <br />
            across hundreds of <br /> markets.
          </>
        }
        buttonText="Start trading"
      />
    </div>
  );
};
export default Content6;
