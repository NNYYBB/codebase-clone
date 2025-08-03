import ContentSection from "../common/ContentSection";
import bg from "../asset/images/Prime.webp";

const Content8 = () => {
  return (
    <div>
      <ContentSection
        image={bg}
        mainTitle={
          <>
            The financial institution
            <br /> for a digital asset future
          </>
        }
        text="PRIME"
        description={
          <>
            Coinbase Prime is the first choice for sophisticated investors and{" "}
            <br />
            institution that want to invest in digital assets.
          </>
        }
        buttonText="Learn more"
      />
    </div>
  );
};
export default Content8;
