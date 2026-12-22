import React from 'react';
import { Link } from 'react-router-dom';

function OpenAccount() {
    return ( 
         <div className="container p-5 ">
            <div className="row text-center">
                <h3> <b>Open a Zerodha account</b></h3>
                <p>Modern platforms and apps, ₹0 investments, and flat ₹20 intraday and F&O trades.</p>
                <Link to="/signup"type="button" class="btn-solid  theme-primary " style={{width:"20%",margin:"0 auto"}} >Signup Now</Link>
            </div>
        </div>
     );
}

export default OpenAccount;