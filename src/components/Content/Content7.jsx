import ContentSection from "../common/ContentSection"
import bg from "../asset/images/Wallet.webp"

const Content7 =()=>{
    return(
        <div>
      <ContentSection
        image={bg}
        mainTitle={
          <>
           Do more with your crypto <br />
           with Coinbase Wallet
          </>
        }
        text="WALLET"
        description={
          <>
          store your crpto in your own personal crypto wallet and explore
            <br /> decentralized finance (DeFi),buy and Sell NFTs,and more.
            charting <br />
         
          </>
        }
        buttonText="Learn more"
      />
    </div>
    )
}
export default Content7