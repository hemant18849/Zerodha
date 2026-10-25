import React from 'react';


function Awards() {
    return (
        <div className="container mt-5">
            <div className="row ">
                <div className="col-6  ">
                    <img src = "media/images/largestBroker.svg" style={{width:"100%"}} alt="largestBroker" className='img-fluid'/>
                </div>
                <div className="col-6 p-5 mt-5">
                    <h2> Largest stock brocker in India </h2>
                    <p className="mb-5">2+ million Zerodha clients contributes to over 15% of all retailer order volumes in India by trading and investing in :</p>
                    <div className="row">
                        <div className='col-6'>
                            <ul>
                        <li>
                            <p>Futures and Options</p>
                        </li>
                        <li>
                            <p>Commodity derivatives</p>
                        </li>
                        <li>
                            <p>Currency derivatives</p>
                        </li>
                            </ul>
                        </div>
                        <div className='col-6'>
                            <ul>
                        <li>
                            <p>Stocks & IPOS</p>
                        </li>
                        <li>
                            <p>Direct mutual funds</p>
                        </li>
                        <li>
                            <p>Bonds & Govt Securities</p>
                        </li>
                           </ul>
                        </div>
                    </div>
                    <img src="media\images\pressLogos.png" style={{ width: '90%' }} alt="Press Logos"/>
                </div>
            </div>
        </div>
    );
}

export default Awards;