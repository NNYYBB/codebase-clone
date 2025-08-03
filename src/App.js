import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/common/Header";
import Content1 from "./components/Content/Content1";
import Content2 from "./components/Content/Content2";
import Content3 from "./components/Content/Content3";
import Content4 from "./components/Content/Content4";
import Content5 from "./components/Content/Content5";
import Content6 from "./components/Content/Content6";
import Content7 from "./components/Content/Content7";
import Content8 from "./components/Content/Content8";
import Content9 from "./components/Content/Content9";

import Bitcoinpage from "./components/pages/content2page/Bitcoinpage";
import Ethereumpage from "./components/pages/content2page/Ethereumpage";
import Tetherpage from "./components/pages/content2page/Tetherpage";
import Solanapage from "./components/pages/content2page/Solanapage";
import Xrppage from "./components/pages/content2page/Xrppage"
import Content10 from "./components/Content/Content10";
import Content11 from "./components/Content/Content11";
import Content12 from "./components/Content/Content12";
import Footer from "./components/common/Footer";






const App = () => {
  return (
    <BrowserRouter>
      <div className="bg-white ">
        <div>
          <Header />
          <div>
            <Routes>
             
              <Route path="/" element={
                <>
                  <Content1 />
                  <Content2 />
                  <Content3/>
                  <Content4/>
                  <Content5/>
                  <Content6/>
                  <Content7/>
                  <Content8/>
                  <Content9/>
                  <Content10/>
                  <Content11/>
                  <Content12/>
                  <Footer/>
                </>
              } />
              
              <Route path="/crypto/bitcoin" element={<Bitcoinpage />} />
              <Route path="/crypto/ethereum" element={<Ethereumpage />} />
              <Route path="/crypto/solana" element={<Solanapage/>}/>
              <Route path="/crypto/xrp" element={<Xrppage/>}/>
              <Route path="/crypto/tether" element={<Tetherpage/>}/>
              
          
            </Routes>
          </div>
        </div>
      </div>
    </BrowserRouter>
  );
};

export default App;