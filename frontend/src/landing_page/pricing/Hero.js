import React from "react";
import { Link, NavLink } from "react-router-dom";

function Hero() {
  return (
    <div className="container">
      <div className="row p-5 mt-5 border-bottom text-center">
        <h3 className="mt-5">pricing</h3>
        <h4 className="text-muted mt-5">List of all charges and taxes</h4>
      </div>
      <div className="row p-5 mt-5">
        <div className="col-4 p-5 text-center">
          <img src="media/images/pricingEquity.svg" />
          <h4 className="fs-3">Free equity delivery</h4>
          <p className="text-muted">
            All equity delivery investments (NSE, BSE), are absolutely free — ₹
            0 brokerage.
          </p>
        </div>
        <div className="col-4 p-5 text-center">
          <img src="media/images/intradayTrades.svg" />
          <h4 className="fs-3">Intraday and F&O trades</h4>
          <p>
            Flat ₹ 20 or 0.03% (whichever is lower) per executed order on
            intraday trades across equity, currency, and commodity trades. Flat
            ₹20 on all option trades.
          </p>
        </div>
        <div className="col-4 p-5 text-center">
          <img src="media/images/pricingEquity.svg" />
          <h4 className="fs-3">Free direct MF</h4>
          <p>
            All direct mutual fund investments are absolutely free — ₹ 0
            commissions & DP charges.
          </p>
        </div>
        <div className="container p-5 ">
            <div className="row text-center">
                <h3> <b>Open a Zerodha account</b></h3>
                <p>Modern platforms and apps, ₹0 investments, and flat ₹20 intraday and F&O trades.</p>
                <Link to="/signup"type="button" class="btn-solid  theme-primary " style={{width:"20%",margin:"0 auto"}} >Signup Now</Link>
            </div>
        </div>
      </div>
    </div>
  );
}


export default Hero;
